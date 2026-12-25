import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)
    best, start = 0, 0
    for i in range(n):
        x = a[i]
        for j in range(n - 1, i + best, -1):
            if math.gcd(x, a[j]) == 1:
                best, start = j - i, i + 1
                break
    if best == 0:
        print(-1)
    else:
        print(best, start)


import math
main()
