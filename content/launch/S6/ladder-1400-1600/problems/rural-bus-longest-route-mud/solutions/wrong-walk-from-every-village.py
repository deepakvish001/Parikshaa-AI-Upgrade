import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    road = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        p, w, s = data[3 * (i - 2) + 1: 3 * (i - 2) + 4]
        road[i].append((p, w, s))
        road[p].append((i, w, s))
    best = 0
    for start in range(1, n + 1):
        stack = [(start, 0, 0, 0)]
        while stack:
            at, came, length, last = stack.pop()
            best = max(best, length)
            for to, w, s in road[at]:
                if to != came and not (s and last):
                    stack.append((to, at, length + w, s))
    print(best)


main()
