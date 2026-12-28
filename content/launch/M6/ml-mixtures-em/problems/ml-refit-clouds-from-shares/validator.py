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
    need(len(head) == 4, "n, d, k and floor")
    n, d, k, floor = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 5000 and 1 <= d <= 30 and 1 <= k <= 10 and 0 <= floor <= 10, "sizes in range")
    total += n * (d + k)
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(-100 <= v <= 100 for v in row), "d numbers from -100 to 100")
    for _ in range(n):
        row = [round(float(v) * 100) for v in line().split()]
        need(len(row) == k and all(v >= 0 for v in row) and sum(row) == 100, "k shares that add up to 1")
need(total <= 100000, "the sum of n * (d + k) is at most 100000")

need(AT == len(DATA), "extra lines at the end")
