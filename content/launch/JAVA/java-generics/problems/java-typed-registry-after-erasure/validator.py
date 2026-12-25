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


q = ints(1, 1)[0]
need(q <= 2000, "q is too large")
def word(w):
    need(w.isalpha() and w.islower() and len(w) <= 10, "bad word")
for _ in range(q):
    p = line().split()
    if p[0] in ("int", "num", "nums"):
        word(p[1])
        need(abs(int(p[2])) <= 1000000000, "bad number")
    elif p[0] in ("str", "words"):
        word(p[1])
        word(p[2])
    elif p[0] == "count":
        need(p[1] in ("int", "num", "str", "list", "any"), "bad type")
    else:
        need(p[0] in ("sneak", "get", "del") and p[1] in ("int", "num", "str", "list"), "bad operation")
        word(p[2])

need(AT == len(DATA), "extra lines at the end")
