import sys


def farthest_islands(n, u, v, s):
    # The ferry u[i] -> v[i] is cancelled. Return (D, islands at D, islands not reached).
    off = [set() for _ in range(n + 1)]
    for a, b in zip(u, v):
        off[a].add(b)
        off[b].add(a)
    rides = [-1] * (n + 1)
    rides[s] = 0
    waiting = [c for c in range(1, n + 1) if c != s]
    queue = [s]
    for x in queue:
        left = []
        for y in waiting:
            if y in off[x]:
                left.append(y)
            else:
                rides[y] = rides[x] + 1
                queue.append(y)
        waiting = left  # viz: visit
    top = rides[queue[-1]]
    at_top = sum(1 for x in queue if rides[x] == top)
    return top, at_top, n - len(queue)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s = data[0], data[2]
    print(*farthest_islands(n, data[3::2], data[4::2], s))


main()
