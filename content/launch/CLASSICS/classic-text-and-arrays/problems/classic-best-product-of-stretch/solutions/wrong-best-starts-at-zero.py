import sys


def best_product(card):
    # Return the largest product of an unbroken stretch of at least one card.
    high = low = card[0]
    best = max(0, card[0])
    for i in range(1, len(card)):
        x = card[i]
        choices = (x, high * x, low * x)
        high = max(choices)
        low = min(choices)
        best = max(best, high)  # viz: take
    return best


def main():
    data = sys.stdin.read().split()
    card = [int(v) for v in data[1:]]
    print(best_product(card))


main()
