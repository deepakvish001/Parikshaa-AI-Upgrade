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
    need(len(head) == 4, "n, k, size and lr")
    n, k, size, lr = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 10000 and 1 <= k <= 10 and 1 <= size <= 10000 and 0.0001 <= lr <= 0.5, "the first line is out of range")
    total += n
    theta = [0.0] * (k + 1)
    batch = []
    for i in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == k + 1 and all(-60 <= v <= 60 for v in row), "k + 1 numbers from -60 to 60")
        batch.append(row)
        if len(batch) == size or i == n - 1:
            slope = [0.0] * (k + 1)
            for r in batch:
                miss = sum(p * q for p, q in zip(r[:k], theta)) + theta[k] - r[k]
                for j in range(k):
                    slope[j] += 2 * miss * r[j]
                slope[k] += 2 * miss
            theta = [p - lr * s / len(batch) for p, s in zip(theta, slope)]
            need(all(abs(v) <= 1000 for v in theta), "the weights stay between -1000 and 1000")
            batch = []
need(total <= 10000, "the sum of n is at most 10000")

need(AT == len(DATA), "extra lines at the end")
