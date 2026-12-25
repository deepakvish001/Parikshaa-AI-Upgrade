import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[:3]
    w = data[3:3 + n]
    bad = set()
    for i in range(m):
        u, v = data[3 + n + 2 * i] - 1, data[4 + n + 2 * i] - 1
        bad.add((u, v))
        bad.add((v, u))
    trips = []
    best = [n]

    def go(i):
        if len(trips) >= best[0]:
            return
        if i == n:
            best[0] = len(trips)
            return
        for t in trips:
            if sum(w[j] for j in t) + w[i] <= cap and all((i, j) not in bad for j in t):
                t.append(i)
                go(i + 1)
                t.pop()
        trips.append([i])
        go(i + 1)
        trips.pop()

    go(0)
    print(best[0])


main()
