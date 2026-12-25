import sys


def main():
    l, r, k, c = map(int, sys.stdin.read().split())
    total = 0
    for x in range(l, r + 1):
        a, b, carry, run, ok = x, k, 0, 0, True
        while a or b or carry:
            carry = 1 if a % 10 + b % 10 + carry >= 10 else 0
            run = run + 1 if carry else 0
            if run > c:
                ok = False
                break
            a //= 10
            b //= 10
        total += ok
    print(total)


main()
