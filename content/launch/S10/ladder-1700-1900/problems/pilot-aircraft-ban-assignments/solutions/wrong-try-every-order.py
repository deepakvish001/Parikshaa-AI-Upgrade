import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    bans = {(data[2 + 2 * i] - 1, data[3 + 2 * i] - 1) for i in range(m)}
    total = 0
    for order in permutations(range(n)):
        if all(pair not in bans for pair in enumerate(order)):
            total += 1
    print(total % 998244353)


main()
