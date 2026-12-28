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
total = people = 0
for _ in range(t):
    n, m, u, v = ints(4, 1, 30000)
    need(u <= 100 and v <= 100, "u and v are at most 100")
    total += n
    people += m
    need(total <= 30000 and people <= 30000, "the sums of n and m are at most 30000")
    before = 0
    for _ in range(n):
        c, a, p, g = ints(4, 0, 1000000000)
        need(c < m, "a client from 0 to m - 1")
        need(a >= before, "arrivals never fall")
        need(1 <= p <= 10000 and 1 <= g <= 10000, "prompt and out from 1 to 10000")
        before = a

need(AT == len(DATA), "extra lines at the end")
