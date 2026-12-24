import sys


def main():
    lo, hi, k = map(int, sys.stdin.read().split())
    found = 0
    for x in range(lo, hi + 1):
        s = str(x)
        if all(a != b for a, b in zip(s, s[1:])) and sum(map(int, s)) % k == 0:
            found += 1
    print(found)


main()
