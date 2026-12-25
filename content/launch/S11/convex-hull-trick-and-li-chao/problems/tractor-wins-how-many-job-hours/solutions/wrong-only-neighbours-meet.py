import sys


def main():
    data = sys.stdin.read().split()
    n, hours = int(data[0]), int(data[1])
    cards = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    best = {}
    for i in range(n):
        fee, rate = cards[i]
        if rate not in best or fee < cards[best[rate]][0]:
            best[rate] = i
    order = [best[r] for r in sorted(best, reverse=True)]

    def meet(a, b):
        return -((cards[a][0] - cards[b][0]) // (cards[a][1] - cards[b][1]))

    won = [0] * n
    for k, i in enumerate(order):
        lo = max(1, meet(order[k - 1], i)) if k > 0 else 1
        hi = min(hours, meet(i, order[k + 1]) - 1) if k + 1 < len(order) else hours
        won[i] = max(0, hi - lo + 1)
    print(*won)


main()
