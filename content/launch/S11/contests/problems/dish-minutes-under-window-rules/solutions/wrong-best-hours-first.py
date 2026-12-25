import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    u = data[2:2 + n]
    g = data[2 + n:2 + 2 * n]
    rules = [data[2 + 2 * n + 4 * j: 6 + 2 * n + 4 * j] for j in range(m)]
    x = [0] * n
    order = sorted(range(n), key=lambda t: -g[t])

    def room(t):
        best = u[t] - x[t]
        for l, r, lo, hi in rules:
            if l - 1 <= t < r:
                best = min(best, hi - sum(x[l - 1:r]))
        return max(best, 0)

    for l, r, lo, hi in sorted(rules, key=lambda q: q[1]):
        need = lo - sum(x[l - 1:r])
        for t in order:
            if need > 0 and l - 1 <= t < r:
                add = min(need, room(t))
                x[t] += add
                need -= add
        if need > 0:
            print("NO")
            return
    for t in order:
        if g[t] > 0:
            x[t] += room(t)
    print(sum(a * b for a, b in zip(x, g)))


main()
