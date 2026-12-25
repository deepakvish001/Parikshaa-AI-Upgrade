import sys


def best_earnings(n, u, d, calls):
    # calls: list of (pole, pay) in order. Return the largest earning.
    size = 10 ** 5
    low = [-10 ** 18] * (size + 1)
    high = [-10 ** 18] * (size + 1)
    answer = 0
    for x, w in calls:
        a = -10 ** 18
        j = x
        while j:
            if low[j] > a:
                a = low[j]
            j &= j - 1
        b = -10 ** 18
        j = size + 1 - x
        while j:
            if high[j] > b:
                b = high[j]
            j &= j - 1
        best = max(a - u * x, b + d * x)
        value = w + (best if best > -10 ** 17 else 0)  # viz: take
        if value > answer:
            answer = value
        key = value + u * x
        j = x
        while j <= size:
            if key > low[j]:
                low[j] = key
            j += j & -j
        key = value - d * x
        j = size + 1 - x
        while j <= size:
            if key > high[j]:
                high[j] = key
            j += j & -j
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, u, d = data[:3]
    it = iter(data[3:])
    print(best_earnings(n, u, d, list(zip(it, it))))


main()
