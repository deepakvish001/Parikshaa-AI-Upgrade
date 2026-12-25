import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    w = [0] + data[2:2 + n]
    routes = [data[2 + n + 3 * j:5 + n + 3 * j] for j in range(m)]
    lean = [0] * (n + 1)
    for u, v, c in routes:
        lean[u] += 1
        lean[v] -= 1
    total = sum(w[i] * lean[i] ** 2 for i in range(1, n + 1))
    used = [False] * m
    while True:
        best, pick = 0, -1
        for j, (u, v, c) in enumerate(routes):
            if used[j]:
                continue
            change = c + w[u] * ((lean[u] - 2) ** 2 - lean[u] ** 2) + w[v] * ((lean[v] + 2) ** 2 - lean[v] ** 2)
            if change < best:
                best, pick = change, j
        if pick < 0:
            break
        u, v, c = routes[pick]
        used[pick] = True
        lean[u] -= 2
        lean[v] += 2
        total += best
    print(total)


main()
