import sys
from functools import cmp_to_key


def count_cheaper(n, q, price, gram, x, y):
    # pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Return a list of (lower, equal).
    def compare(i, j):
        return price[i] * gram[j] - price[j] * gram[i]

    order = sorted(range(n), key=cmp_to_key(compare))

    def first(money, weight, limit):
        low, high = 0, n
        while low < high:
            mid = (low + high) // 2
            i = order[mid]
            if price[i] * weight - money * gram[i] < limit:
                low = mid + 1
            else:
                high = mid
        return low

    result = []
    for money, weight in zip(x, y):
        start = first(money, weight, 0)
        end = first(money, weight, 1)
        result.append((start, end - start))  # viz: offer
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    mid = 2 + 2 * n
    answers = count_cheaper(n, q, data[2:mid:2], data[3:mid:2], data[mid::2], data[mid + 1::2])
    print("\n".join(f"{a} {b}" for a, b in answers))


main()
