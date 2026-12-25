import sys


def main():
    p, q, d, k = map(int, sys.stdin.read().split())
    r = p % q
    found = 0
    for _ in range(k):
        r *= 10
        if r // q == d:
            found += 1
        r %= q
    print(found)


main()
