import sys


def tea_stretches(sales, k):
    # T is tea, C is coffee, S is a samosa. Count the stretches with teas - coffees >= k.
    n = len(sales)
    shift = 2 * n + 1
    seen = [0] * (3 * n + 3)
    seen[shift] = 1
    low = 1 if k == 0 else 0
    lead = 0
    total = 0
    for order in sales:
        if order == "T":
            lead += 1
            low += seen[lead - k + shift]
        elif order == "C":
            low -= seen[lead - k + shift]
            lead -= 1
        total += low  # viz: order
        seen[lead + shift] += 1
        if k == 0:
            low += 1
    return total


def main():
    data = sys.stdin.read().split()
    print(tea_stretches(data[2], int(data[1])))


main()
