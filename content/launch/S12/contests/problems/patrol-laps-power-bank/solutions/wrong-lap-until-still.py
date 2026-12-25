import sys


def charge_after_laps(n, c, e, k, a):
    # Return the charge after k laps.
    for _ in range(k):
        before = e
        for v in a:
            e = min(c, max(0, e + v))
        if e == before:
            break
    return e


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, e, k = data[:4]
    print(charge_after_laps(n, c, e, k, data[4:]))


main()
