import sys


def best_median(a, k):
    # No binary search: for every c, suppose exactly the c smallest marks of the upper half end up raised to x.
    # Then up[c-1] <= x <= up[c] (no upper bound when c = h) and the cost is c * x - (their sum), so the best x for
    # this c is min(up[c], (k + sum) // c). The answer is the best over all c.
    n = len(a)
    up = a[n // 2:]
    h = len(up)
    best, s = up[0], 0
    for c in range(1, h + 1):
        s += up[c - 1]
        x = (k + s) // c
        if c < h:
            x = min(x, up[c])
        if x >= up[c - 1]:
            best = max(best, x)
    return best


def simulate(a, k):
    # Give the grace marks 1 by 1, always to the lowest mark of the upper half.
    up = a[len(a) // 2:]
    for _ in range(k):
        up[0] += 1
        up.sort()
    return up[0]


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = sorted(int(t) for t in data[2:2 + n])
    out = []
    for t in range(q):
        k = int(data[2 + n + t])
        r = best_median(a, k)
        if k <= 300 and n <= 60:
            assert r == simulate(a, k), (r, simulate(a, k))
        out.append(str(r))
    print("\n".join(out))


main()
