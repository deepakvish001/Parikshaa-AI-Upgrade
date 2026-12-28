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


def floats(count, top):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(abs(v) <= top for v in row), "a row of numbers is wrong")
    return row


for _ in range(t):
    head = line().split()
    need(len(head) == 6, "six numbers start a case")
    n, d, k, size, epochs = map(int, head[:5])
    lr = float(head[5])
    need(1 <= n <= 4000 and 1 <= d <= 6 and 1 <= k <= 3 and 1 <= size <= n and 1 <= epochs <= 10, "a size is out of range")
    need(0.0001 <= lr <= 1, "lr out of range")
    total += n
    for _ in range(n):
        x = floats(d + k, 100)[:d]
        need(all(abs(v) <= 3 for v in x), "a feature is at most 3")
        need(lr * (1 + sum(v * v for v in x)) <= 1 + 1e-9, "lr is too large for a ride")
    for _ in range(d + 1):
        floats(k, 10)
    for _ in range(epochs):
        need(sorted(ints(n, 0, n - 1)) == list(range(n)), "an order holds every ride once")
need(total <= 4000, "the sum of n is at most 4000")

need(AT == len(DATA), "extra lines at the end")
