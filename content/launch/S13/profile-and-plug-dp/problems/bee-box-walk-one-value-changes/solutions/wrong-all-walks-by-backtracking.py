import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, q = data[:3]
    n = r * c
    first = data[3:3 + n]
    near = []
    for t in range(n):
        side = ((t - 1, t % c > 0), (t + 1, t % c < c - 1), (t - c, t >= c), (t + c, t < n - c))
        near.append([u for u, ok in side if ok])

    def walk(t, used, total):
        best = total
        for u in near[t]:
            if not used >> u & 1:
                best = max(best, walk(u, used | 1 << u, total + honey[u]))
        return best

    for k in range(q):
        a, b, x = data[3 + n + 3 * k:6 + n + 3 * k]
        honey = first[:]
        honey[a * c + b] = x
        print(max(walk(t, 1 << t, honey[t]) for t in range(n)))


main()
