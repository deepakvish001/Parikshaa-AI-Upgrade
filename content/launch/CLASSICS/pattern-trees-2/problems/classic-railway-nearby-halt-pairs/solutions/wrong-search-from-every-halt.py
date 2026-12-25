import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    halts = []
    for i in range(1, n + 1):
        kids = [c for c in data[2 * i:2 * i + 2] if c]
        if not kids:
            halts.append(i)
        for c in kids:
            near[i].append(c)
            near[c].append(i)
    is_halt = set(halts)
    pairs = 0
    for start in halts:
        dist = [-1] * (n + 1)
        dist[start] = 0
        queue = [start]
        for at in queue:
            for to in near[at]:
                if dist[to] < 0:
                    dist[to] = dist[at] + 1
                    queue.append(to)
                    if to in is_halt and dist[to] <= d:
                        pairs += 1
    print(pairs // 2)


main()
