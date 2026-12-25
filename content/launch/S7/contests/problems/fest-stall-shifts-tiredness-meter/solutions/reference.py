import sys


def best_earning(p, k):
    # p[i] is the pay of slot i, k is the largest meter value allowed. Return the most money.
    k = min(k, len(p))
    low = -10 ** 18
    best = [0] + [low] * k
    for i, pay in enumerate(p):
        work = [low] + [x + pay for x in best[:k]]
        rest = best[2:] + [low] * min(2, k + 1)
        rest = rest[:k + 1]
        rest[0] = max(best[:3])
        best = list(map(max, work, rest))  # viz: slot
    return max(best)


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    p = [int(x) for x in data[2:]]
    print(best_earning(p, k))


main()
