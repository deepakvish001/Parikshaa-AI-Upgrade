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


q, bonus = ints(2)
need(1 <= q <= 2000 and 0 <= bonus <= 10, "q or bonus")
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("H", "E", "B", "N", "C"), "op")
    v = [int(t) for t in w[1:]]
    if w[0] == "H":
        need(len(v) == 2 and 1 <= v[0] <= 3 and 0 <= v[1] <= 6, "H")
    elif w[0] == "C":
        need(len(v) == 2 and all(1 <= t <= 3 for t in v), "C")
    elif w[0] == "N":
        need(len(v) == 1 and 1 <= v[0] <= 3, "N")
    else:
        need(len(v) == 1 and 0 <= v[0] <= 10, "x")

need(AT == len(DATA), "extra lines at the end")
