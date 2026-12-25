import sys


def rising_ticket(n):
    # n is a string of digits. Return the largest number not above n with digits that never fall.
    digits = [int(c) for c in n]
    cut = len(digits)
    for i in range(1, len(digits)):
        if digits[i - 1] > digits[i]:  # viz: check
            digits[i - 1] -= 1
            cut = i
            break
    for i in range(cut, len(digits)):
        digits[i] = 9
    return "".join(map(str, digits)).lstrip("0")


def main():
    data = sys.stdin.read().split()
    print("\n".join(rising_ticket(n) for n in data[1:]))


main()
