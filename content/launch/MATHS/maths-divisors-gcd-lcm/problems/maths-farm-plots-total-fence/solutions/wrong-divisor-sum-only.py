import sys


def total_fence(n):
    total = 0
    a = 1
    while a * a <= n:
        if n % a == 0:  # viz: side
            total += 2 * (a + n // a)
        a += 1
    r = int(n ** 0.5)
    return total - 2 * r if r * r == n else total


def main():
    n = int(sys.stdin.read())
    print(total_fence(n))


main()
