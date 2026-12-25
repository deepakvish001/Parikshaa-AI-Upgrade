import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    squad = [0] + [int(x) for x in data[3:3 + n]]
    rest = [int(x) for x in data[3 + n:]]
    after = [[] for _ in range(n + 1)]
    wait = [0] * (n + 1)
    for i in range(k):
        after[rest[2 * i]].append(rest[2 * i + 1])
        wait[rest[2 * i + 1]] += 1
    queue = [v for v in range(1, n + 1) if wait[v] == 0]
    for v in queue:
        for w in after[v]:
            wait[w] -= 1
            if wait[w] == 0:
                queue.append(w)
    if len(queue) < n:
        print(-1)
        return
    blocks = {}
    for p in queue:
        key = squad[p] if squad[p] else -p
        blocks.setdefault(key, []).append(p)
    print(*[p for members in blocks.values() for p in members])


main()
