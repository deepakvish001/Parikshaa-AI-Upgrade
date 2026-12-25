import sys


def main():
    a, b, k = map(int, sys.stdin.read().split())
    total = 0
    for x in range(a, b + 1):
        s = str(x)
        rises = 0
        for p, q in zip(s, s[1:]):
            if q > p:
                rises += 1
        if rises == k:
            total += 1
    print(total)


main()
