import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[i:i + 3] for i in range(2, 2 + 3 * m, 3)]
    reached = {1}
    total = 0
    while len(reached) < n:
        best = None
        for u, v, c in roads:
            if (u in reached) != (v in reached):
                if best is None or c < best[0]:
                    best = (c, v if u in reached else u)
        if best is None:
            print(-1)
            return
        total += best[0]
        reached.add(best[1])
    print(total)


main()
