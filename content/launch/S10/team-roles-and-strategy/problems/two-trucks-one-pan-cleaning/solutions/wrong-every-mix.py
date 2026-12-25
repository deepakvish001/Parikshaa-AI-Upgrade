import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    da = data[3:3 + n]
    ca = data[3 + n:3 + 2 * n]
    db = data[3 + 2 * n:3 + 2 * n + m]
    cb = data[3 + 2 * n + m:]
    best = [-1]
    sys.setrecursionlimit(10000)

    def go(i, j, last, clock):
        if i == n and j == m:
            if best[0] < 0 or clock < best[0]:
                best[0] = clock
            return
        if i < n:
            t = clock + da[i] + (s if last == 1 else 0)
            if t <= ca[i]:
                go(i + 1, j, 0, t)
        if j < m:
            t = clock + db[j] + (s if last == 0 else 0)
            if t <= cb[j]:
                go(i, j + 1, 1, t)

    go(0, 0, -1, 0)
    print(best[0])


main()
