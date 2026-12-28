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
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "n, steps and rate")
    n, steps, rate = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 1000 and 0 <= steps <= 200, "n from 1 to 1000, steps from 0 to 200")
    total += n
    x = [float(v) for v in line().split()]
    y = [float(v) for v in line().split()]
    need(len(x) == n and all(-10 <= v <= 10 for v in x), "n values of x from -10 to 10")
    need(len(y) == n and all(-100 <= v <= 100 for v in y), "n values of y from -100 to 100")
    need(0 < rate and rate * (1 + sum(v * v for v in x) / n) <= 1 + 1e-9, "the rate is too large")
need(total <= 2000, "the sum of n is at most 2000")

need(AT == len(DATA), "extra lines at the end")
