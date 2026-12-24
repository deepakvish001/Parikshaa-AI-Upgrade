import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, m = d[0], d[1]
    at = 2
    packs = []
    for _ in range(m):
        price, c = d[at], d[at + 1]
        packs.append((price, set(d[at + 2:at + 2 + c])))
        at += 2 + c
    best = [-1]

    def go(i, have, cost):
        if i == m:
            if len(have) == k and (best[0] < 0 or cost < best[0]):
                best[0] = cost
            return
        go(i + 1, have, cost)
        go(i + 1, have | packs[i][1], cost + packs[i][0])

    go(0, set(), 0)
    print(best[0])


main()
