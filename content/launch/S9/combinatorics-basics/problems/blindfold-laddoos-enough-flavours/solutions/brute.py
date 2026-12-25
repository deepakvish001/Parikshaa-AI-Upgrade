import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2 : 2 + n]
    rest = data[2 + n :]
    for j in range(q):
        t, r = rest[2 * j], rest[2 * j + 1]
        if sum(1 for x in a if x >= r) < t:
            print(-1)
            continue
        worst = 0
        for hand in itertools.product(*[range(x + 1) for x in a]):
            if sum(1 for x in hand if x >= r) < t:
                worst = max(worst, sum(hand))
        print(worst + 1)


import itertools

main()
