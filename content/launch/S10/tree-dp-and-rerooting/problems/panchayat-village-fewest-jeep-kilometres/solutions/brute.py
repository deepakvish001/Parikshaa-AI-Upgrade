import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    people = [0] + data[2:2 + n]
    adj = [[] for _ in range(n + 1)]
    at = 2 + n
    for _ in range(n - 1):
        a, b, w = data[at], data[at + 1], data[at + 2]
        at += 3
        adj[a].append((b, w))
        adj[b].append((a, w))
    best = None
    for start in range(1, n + 1):
        total = 0

        order = [(start, 0, 0)]
        for x, p, w in order:
            for y, d in adj[x]:
                if y != p:
                    order.append((y, x, d))
        count = people[:]
        for x, p, w in reversed(order[1:]):
            jeeps = 0
            while jeeps * k < count[x]:
                jeeps += 1
            total += jeeps * w
            count[p] += count[x]
        if best is None or total < best[1]:
            best = (start, total)
    print(*best)


main()
