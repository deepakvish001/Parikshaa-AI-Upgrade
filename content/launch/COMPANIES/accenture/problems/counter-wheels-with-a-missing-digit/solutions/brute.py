import sys


def main():
    b, d, k = (int(x) for x in sys.stdin.read().split())
    value = 0
    while k:
        value += 1
        digits, rest = [], value
        while rest:
            digits.append(rest % b)
            rest //= b
        if d not in digits:
            k -= 1
    print("".join(str(x) for x in reversed(digits)))


main()
