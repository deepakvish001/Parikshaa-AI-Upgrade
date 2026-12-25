import sys


def check_digit(x):
    total = 0
    turn = 0
    x = int(str(x)[::-1])
    while x > 0:
        digit = x % 10
        x //= 10
        if digit:
            product = digit * (turn % 3 + 1)
            total += product // 10 + product % 10  # viz: add
            turn += 1
    return (10 - total % 10) % 10


def main():
    data = sys.stdin.read().split()
    print("\n".join(str(check_digit(int(w))) for w in data[1:]))


main()
