import sys


def main():
    n = int(sys.stdin.read())
    total = 0
    for a in range(1, n + 1):
        if n % a == 0 and a <= n // a:
            total += 2 * (a + n // a)
    print(total)


main()
