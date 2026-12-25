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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
def check(t, v):
    if t == "s":
        need(v.isalpha() and v.islower() and len(v) <= 12, "bad word")
    elif t == "b":
        need(v in ("0", "1"), "bad bool")
    else:
        lim = 2**31 if t == "i" else 2**63
        need(-lim <= int(v) < lim, "number out of range")
for _ in range(q):
    s = line().split()
    need(len(s) >= 3 and s[0] in ("ONE", "BAG") and s[1] in ("i", "l", "b", "s"), "bad line")
    if s[0] == "ONE":
        need(len(s) == 3, "bad length")
        check(s[1], s[2])
    else:
        need(0 <= int(s[2]) <= 20 and len(s) == 3 + int(s[2]), "bad bag")
        for v in s[3:]:
            check(s[1], v)

need(AT == len(DATA), "extra lines at the end")
