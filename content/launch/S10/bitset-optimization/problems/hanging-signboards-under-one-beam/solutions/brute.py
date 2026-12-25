import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    p = data[2:2 + 2 * n:2]
    w = data[3:3 + 2 * n:2]
    best = 0
    for mask in range(1 << n):
        total = 0
        ok = True
        for i in range(n):
            if mask >> i & 1:
                if p[i] and not mask >> (p[i] - 1) & 1:
                    ok = False
                    break
                total += w[i]
        if ok and best < total <= c:
            best = total
    print(best)


main()
