import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    w = data[2 + 2 * n:2 + 3 * n]
    open_above = [0] * n
    below = [[] for _ in range(n)]
    for k in range(m):
        u, v = data[2 + 3 * n + 2 * k] - 1, data[3 + 3 * n + 2 * k] - 1
        open_above[u] += 1
        below[v].append(u)
    clock = sum(d)
    worst = 0
    placed = [False] * n
    for _ in range(n):
        pick, fine = -1, 0
        for i in range(n):
            if not placed[i] and open_above[i] == 0:
                here = w[i] * (clock - c[i]) if clock > c[i] else 0
                if pick < 0 or here < fine:
                    pick, fine = i, here
        placed[pick] = True
        worst = max(worst, fine)
        clock -= d[pick]
        for u in below[pick]:
            open_above[u] -= 1
    print(worst)


main()
