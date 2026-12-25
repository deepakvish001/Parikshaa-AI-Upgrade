import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]
m = ints(1, 2, 40000)[0]
inside = False
for _ in range(m):
    s = raw()
    need(len(s) <= 60, "line too long")
    if s == "[end]":
        need(inside, "end without a section")
        inside = False
    elif s.startswith("["):
        p = s[1:-1].split()
        need(not inside and s.endswith("]") and len(p) == 2 and p[0] in ("csv", "kv"), "bad header")
        inside = True
    else:
        need(inside, "row outside a section")
need(not inside, "last section is not closed")

need(AT == len(DATA), "extra lines at the end")
