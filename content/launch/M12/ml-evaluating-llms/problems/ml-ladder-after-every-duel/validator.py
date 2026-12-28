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
size = 0
for _ in range(t):
    n, m, start, step, seat = ints(5, 0, 40000)
    need(2 <= n <= 100, "n from 2 to 100")
    need(start <= 3000 and 1 <= step <= 200 and seat <= 200, "start, step and seat in their limits")
    size += m
    need(size <= 40000, "the sum of m is at most 40000")
    for _ in range(m):
        a, b, r = ints(3, 0, 99)
        need(a < n and b < n and a != b and r <= 2, "two different helpers and a result 0, 1 or 2")

need(AT == len(DATA), "extra lines at the end")
