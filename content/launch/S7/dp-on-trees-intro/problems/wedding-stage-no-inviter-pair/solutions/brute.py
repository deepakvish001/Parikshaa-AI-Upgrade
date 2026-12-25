import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    joy = data[1:1 + n]
    up = data[1 + n:]
    best = 0
    for mask in range(1 << n):
        total = 0
        ok = True
        for i in range(n):
            if mask >> i & 1:
                if i and mask >> (up[i - 1] - 1) & 1:
                    ok = False
                    break
                total += joy[i]
        if ok and total > best:
            best = total
    print(best)


main()
