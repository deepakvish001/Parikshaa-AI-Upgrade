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


import math

def rounds_ok(x, means, spread, rounds):
    """The fit in plain Python; False when a group gets too small or too flat."""
    k = len(means)
    w, mu, cov = [1.0 / k] * k, [tuple(m) for m in means], [(spread, 0.0, spread)] * k
    for _ in range(rounds):
        acc = [[0.0] * 6 for _ in range(k)]
        for a, b in x:
            logs = []
            for j in range(k):
                p, q, r = cov[j]
                det = p * r - q * q
                u, v = a - mu[j][0], b - mu[j][1]
                logs.append(math.log(w[j]) - 0.5 * math.log(det) - 0.5 * (r * u * u - 2 * q * u * v + p * v * v) / det)
            top = max(logs)
            part = [math.exp(v - top) for v in logs]
            total = sum(part)
            for j in range(k):
                s = part[j] / total
                for c, v in enumerate((1, a, b, a * a, a * b, b * b)):
                    acc[j][c] += s * v
        for j in range(k):
            size, a, b, aa, ab, bb = acc[j]
            if size < 1:
                return False
            a, b = a / size, b / size
            w[j], mu[j], cov[j] = size / len(x), (a, b), (aa / size - a * a, ab / size - a * b, bb / size - b * b)
            if cov[j][0] * cov[j][2] - cov[j][1] ** 2 < 0.01:
                return False
    return True

t = ints(1, 1, 60)[0]
all_stalls = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n, k, rounds and spread")
    n, k, rounds, spread = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(3 <= n and 1 <= k <= 4 and 1 <= rounds <= 20 and 0.1 <= spread <= 100, "sizes in range")
    all_stalls += n
    rows = []
    for _ in range(n + k):
        row = [float(v) for v in line().split()]
        need(len(row) == 2 and all(-100 <= v <= 100 for v in row), "two numbers from -100 to 100")
        rows.append(row)
    need(rounds_ok(rows[:n], rows[n:], spread, rounds), "a group becomes too small or too flat")
need(all_stalls <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
