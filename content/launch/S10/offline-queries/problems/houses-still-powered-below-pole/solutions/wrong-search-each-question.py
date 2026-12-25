import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    strength = [0, 0] + data[n + 1:2 * n]
    houses = [0] + data[2 * n:3 * n]
    at = 3 * n
    for i in range(q):
        v, w = data[at + 2 * i], data[at + 2 * i + 1]
        reached = {v}
        total = houses[v]
        for u in range(v + 1, n + 1):
            if parent[u] in reached and strength[u] >= w:
                reached.add(u)
                total += houses[u]
        print(total)


main()
