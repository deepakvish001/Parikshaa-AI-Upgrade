import sys


def main():
    n, K = map(int, sys.stdin.read().split())
    total = 0
    for x in range(1, n + 1):
        rest, p, marks = x, 2, 0
        while p * p <= rest:
            power = 0
            while rest % p == 0:
                rest //= p
                power += 1
            if power >= 2:
                marks += 1
            p += 1
        if marks == K:
            total += 1
    print(total)


main()
