import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    people = [0] + data[1:1 + n]
    up = [0, 0] + data[1 + n:]
    best = None
    for cut in range(2, n + 1):
        far = [False] * (n + 1)
        side = 0
        for v in range(1, n + 1):
            far[v] = v == cut or (v > 1 and far[up[v]])
            if far[v]:
                side += people[v]
        gap = abs(side - (sum(people) - side))
        if best is None or (gap, cut) < best:
            best = (gap, cut)
    print(best[1], best[0])


main()
