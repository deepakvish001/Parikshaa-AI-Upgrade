import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    c = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    sets = []
    for j in range(m):
        px, py = data[2 + 2 * n + 2 * j], data[3 + 2 * n + 2 * j]
        seen = set()
        for i in range(n):
            ax, ay = c[i]
            bx, by = c[(i + 1) % n]
            if (bx - ax) * (py - ay) - (by - ay) * (px - ax) < 0:
                seen.add(i)
        sets.append(seen)
    masks = {sum(1 << i for i in s) for s in sets}
    full = (1 << n) - 1
    level = {0}
    reached = {0}
    used = 0
    while level:
        if full in level:
            print(used)
            return
        nxt = set()
        for have in level:
            low = 0
            while have >> low & 1:
                low += 1
            for one in masks:
                if one >> low & 1 and have | one not in reached:
                    reached.add(have | one)
                    nxt.add(have | one)
        level = nxt
        used += 1
    print(-1)


main()
