import sys


def bill(stalls, chosen):
    return sum(min(abs(x - stalls[m][0]) + abs(y - stalls[m][1]) for m in chosen) for x, y in stalls)


def best_swap(stalls, depots):
    now = bill(stalls, depots)
    best = (now, -1, -1)
    for p in range(len(depots)):
        rest = depots[:p] + depots[p + 1:]
        for c in range(len(stalls)):
            if c not in depots:
                b = bill(stalls, rest + [c])
                if b < best[0]:
                    best = (b, p, c)
    return best[1], best[2], best[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        stalls = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(n)]
        at += 2 * n
        print(*best_swap(stalls, data[at:at + k]))
        at += k


main()
