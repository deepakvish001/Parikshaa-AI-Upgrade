import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, machine = 0, 0
    for i in range(n):
        x = a[i]
        covered = 1
        for j in range(n):
            if j != i:
                g = gcd(x, a[j])
                covered = covered // gcd(covered, g) * g
        if x // covered > best:
            best, machine = x // covered, i + 1
    print(machine, best)


main()
