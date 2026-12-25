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


n, m, q, w = ints(4, 1, 10**5)
need(max(n, m, q) <= 4 * 10**4, "n, m and q are at most 4 * 10^4")
r = ints(n, 0, 10**5)
c = ints(m, 0, 10**5)
for _ in range(q):
    t, x = ints(2, 1, 4 * 10**4)
    need(t <= 4, "t is 1 to 4")
    side = r if t < 3 else c
    need(x <= len(side), "no such grower or market")
    side[x - 1] += 1 if t % 2 == 1 else -1
    need(0 <= side[x - 1] <= 10**5, "a number leaves 0..10^5")

need(AT == len(DATA), "extra lines at the end")
