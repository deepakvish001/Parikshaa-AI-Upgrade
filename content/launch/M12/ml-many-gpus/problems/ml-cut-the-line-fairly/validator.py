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


t = ints(1, 1, 60)[0]
layers = asked = 0
for _ in range(t):
    L, limit, most, q = ints(4, 1, 1000000)
    need(L <= 1000 and most <= 100 and q <= 20000, "sizes in range")
    layers += L
    asked += q
    ints(L, 1, 1000)
    ints(L, 1, 1000)
    belt = ints(L, 0, 1000)
    need(belt[-1] == 0, "the last belt is 0")
    ints(q, 1, 1000000)
need(layers <= 2000, "the sum of L is at most 2000")
need(asked <= 20000, "the sum of q is at most 20000")

need(AT == len(DATA), "extra lines at the end")
