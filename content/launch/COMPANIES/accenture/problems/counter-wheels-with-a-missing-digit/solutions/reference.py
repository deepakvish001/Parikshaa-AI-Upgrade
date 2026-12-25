import sys


def token_number(b, d, k):
    works = [x for x in range(b) if x != d]
    digits = []
    while k > 0:
        if d == 0:
            k -= 1
        digits.append(works[k % (b - 1)])  # viz: digit
        k //= b - 1
    return "".join(str(x) for x in reversed(digits))


def main():
    b, d, k = (int(x) for x in sys.stdin.read().split())
    print(token_number(b, d, k))


main()
