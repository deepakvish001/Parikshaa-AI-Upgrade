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


def reals(k, top):
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(-top <= v <= top for v in row), "%d numbers of at most %d" % (k, top))
    return row


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n d lam h tol")
    n, d = int(head[0]), int(head[1])
    lam, h, tol = map(float, head[2:])
    need(1 <= n <= 300 and 1 <= d <= 300, "n and d are from 1 to 300")
    need(0 <= lam <= 1 and 0.001 <= h <= 0.1 and 0.001 <= tol <= 0.5, "lam, h, tol in range")
    total += n * d
    x = reals(d, 3)
    reals(d, 100)
    y = reals(n, 100)
    loss = lam * sum(v ** 4 for v in x)
    for i in range(n):
        loss += (sum(a * b for a, b in zip(reals(d, 3), x)) - y[i]) ** 2 / n
    need(loss <= 1000, "the loss is at most 1000")
need(total <= 60000, "the sum of n * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
