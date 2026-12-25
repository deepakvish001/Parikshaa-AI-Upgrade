import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    rules = [[int(x) for x in data[3 + 4 * i:7 + 4 * i]] for i in range(m)]
    lo = [0] * n
    hi = [k] * n
    changed = True
    while changed and all(a <= b for a, b in zip(lo, hi)):
        changed = False
        for kind, u, v, c in rules:
            u, v = u - 1, v - 1
            new = []
            if kind == 1:
                new = [(hi, u, c - lo[v]), (hi, v, c - lo[u])]
            elif kind == 2:
                new = [(lo, u, c - hi[v]), (lo, v, c - hi[u])]
            else:
                new = [(hi, u, c + hi[v]), (lo, v, lo[u] - c)]
            for side, x, value in new:
                if (side is hi and value < hi[x] and hi[x] >= 0) or (side is lo and value > lo[x] and lo[x] <= k):
                    side[x] = max(-1, value) if side is hi else min(k + 1, value)
                    changed = True

    def fits(t):
        for kind, u, v, c in rules:
            a, b = t[u - 1], t[v - 1]
            if not (a + b <= c if kind == 1 else a + b >= c if kind == 2 else a - b <= c):
                return False
        return True

    for t in (lo, hi):
        if all(a <= b for a, b in zip(lo, hi)) and fits(t):
            print("YES")
            print(*t)
            return
    print("NO")


main()
