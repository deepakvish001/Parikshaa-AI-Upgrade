import sys


def best_price(price):
    # price is a string of digits. Return the largest string after at most one swap.
    digits = list(price)
    best = len(digits) - 1
    left = right = -1
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] >= digits[best]:  # viz: look
            best = i
        elif digits[i] < digits[best]:
            left, right = i, best
    if left >= 0:
        digits[left], digits[right] = digits[right], digits[left]
    return "".join(digits)


def main():
    price = sys.stdin.read().split()[0]
    print(best_price(price))


main()
