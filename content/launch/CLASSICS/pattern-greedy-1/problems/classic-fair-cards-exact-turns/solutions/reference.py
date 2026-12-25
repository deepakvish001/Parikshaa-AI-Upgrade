import sys


def best_total(n, k, values):
    # values holds the n numbers on the cards. Return the largest total.
    values = sorted(values)
    total = 0
    smallest = 10 ** 9
    for i in range(n):
        value = values[i]
        if value < 0 and k > 0:
            value = -value
            k -= 1
        total += value  # viz: card
        smallest = min(smallest, abs(value))
    if k % 2 == 1:
        total -= 2 * smallest
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:2 + n]]
    print(best_total(n, k, values))


main()
