import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    diyas = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    total = 0
    for chosen in itertools.combinations(diyas, k):
        points = sorted([(l, 1) for l, r in chosen] + [(r, -1) for l, r in chosen])
        burning, last = 0, 0
        for at, change in points:
            if burning >= 2:
                total += at - last
            burning += change
            last = at
    print(total % 1000000007)


import itertools

main()
