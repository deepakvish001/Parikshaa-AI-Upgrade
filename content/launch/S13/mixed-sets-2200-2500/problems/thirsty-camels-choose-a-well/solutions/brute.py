import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[:3]
    k, c = data[3:3 + m], data[3 + m:]
    total = 0
    for pick in product(*[range(x) for x in c]):
        left = k[:]
        thirsty = 0
        for at in pick:
            while at < m and left[at] == 0:
                at += 1
            if at == m:
                thirsty += 1
            else:
                left[at] -= 1
        total += thirsty == r
    print(total % (10**9 + 7))


main()
