import sys


def token_number(b, d, k):
    works = [x for x in range(b) if x != d]
    digits = []
    if d == 0:
        k -= 1
    while True:
        digits.append(works[k % (b - 1)])
        k //= b - 1
        if k == 0:
            break
    return "".join(str(x) for x in reversed(digits))


def main():
    b, d, k = (int(x) for x in sys.stdin.read().split())
    print(token_number(b, d, k))


main()
