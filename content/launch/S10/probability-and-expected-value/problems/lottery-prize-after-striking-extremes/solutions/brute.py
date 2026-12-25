import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    M = 998244353
    k = int(data[1])
    total = sets = 0
    for chosen in combinations([int(x) for x in data[2:]], k):
        rest = sorted(chosen)[1:-1]
        total += rest[-1] - rest[0]
        sets += 1
    print(total % M * pow(sets, M - 2, M) % M)


main()
