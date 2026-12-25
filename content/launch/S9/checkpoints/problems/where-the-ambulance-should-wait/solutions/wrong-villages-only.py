import sys


def best_cost(n, k, x, w):
    # x[i] is the place and w[i] the urgency of village i. Return the smallest score.
    lo, hi = x[0], x[0]
    for place in x:
        lo, hi = min(lo, place), max(hi, place)  # viz: span
    pairs = list(zip(x, w))

    def score(p):
        risks = [b * (a - p) if a > p else b * (p - a) for a, b in pairs]
        risks.sort(reverse=True)
        return sum(risks[:k])

    spots = sorted(set(x))
    low, high = 0, len(spots) - 1
    while low < high:
        mid = (low + high) // 2
        if score(spots[mid]) <= score(spots[mid + 1]):
            high = mid
        else:
            low = mid + 1
    return score(spots[low])


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + 2 * n:2]]
    w = [int(v) for v in data[3:3 + 2 * n:2]]
    print(f"{best_cost(n, k, x, w):.9f}")


main()
