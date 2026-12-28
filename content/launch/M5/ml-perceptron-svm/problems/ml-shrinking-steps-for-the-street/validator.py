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
total = steps = seen = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n d T k lam")
    n, d, T, k = map(int, head[:4])
    need(1 <= n <= 5000 and 1 <= d <= 50 and 1 <= T <= 5000 and 1 <= k <= 200, "n, d, T and k are in range")
    need(0.001 <= float(head[4]) <= 10, "lam is in range")
    total += n * d
    steps += T
    seen += T * k
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1 and row[d] in ("1", "-1"), "d numbers and a label")
        need(all(abs(float(v)) <= 10 for v in row), "a number is from -10 to 10")
    for _ in range(T):
        ints(k, 0, n - 1)
need(total <= 60000 and steps <= 5000 and seen <= 100000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
