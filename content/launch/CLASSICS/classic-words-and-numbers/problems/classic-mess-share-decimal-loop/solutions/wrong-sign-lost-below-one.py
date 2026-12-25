import sys


def to_decimal(a, b):
    # Return a / b as a decimal string, the repeating part in brackets. b is not 0.
    sign = "-" if a != 0 and (a < 0) != (b < 0) and abs(a) >= abs(b) else ""
    a, b = abs(a), abs(b)
    whole, rest = divmod(a, b)
    if rest == 0:
        return sign + str(whole)
    seen = {}
    digits = []
    while rest and rest not in seen:
        seen[rest] = len(digits)
        rest *= 10
        digits.append(str(rest // b))  # viz: digit
        rest %= b
    if rest:
        start = seen[rest]
        tail = "".join(digits[:start]) + "(" + "".join(digits[start:]) + ")"
    else:
        tail = "".join(digits)
    return sign + str(whole) + "." + tail


def main():
    a, b = map(int, sys.stdin.read().split())
    print(to_decimal(a, b))


main()
