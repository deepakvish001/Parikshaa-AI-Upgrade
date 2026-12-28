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
    need(len(head) == 5, "n, steps and three start values")
    n, steps = int(head[0]), int(head[1])
    r, k, c = map(float, head[2:])
    need(3 <= n <= 50000 and 0 <= steps <= 20, "n and steps in range")
    need(0 < r <= 30 and 0 < k <= 30 and -100 <= c <= 100, "start in range")
    total += n
    ts = [float(v) for v in line().split()]
    hs = [float(v) for v in line().split()]
    need(len(ts) == n and all(0 <= v <= 200 for v in ts), "n times from 0 to 200")
    need(len(hs) == n and all(-1000 <= v <= 1000 for v in hs), "n readings from -1000 to 1000")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")
