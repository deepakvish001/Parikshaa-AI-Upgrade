import sys


def best_profit(k, price):
    # Return the largest total profit with at most k deals.
    k = min(k, len(price) // 2)
    free = [0] * (k + 1)
    hold = [-10**18] * (k + 1)
    for today in price:
        for j in range(1, k + 1):
            if free[j - 1] - today > hold[j]:
                hold[j] = free[j - 1] - today
            if hold[j] + today > free[j]:
                free[j] = hold[j] + today  # viz: sell
    return free[k]


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    price = [int(x) for x in data[2:]]
    print(best_profit(k, price))


main()
