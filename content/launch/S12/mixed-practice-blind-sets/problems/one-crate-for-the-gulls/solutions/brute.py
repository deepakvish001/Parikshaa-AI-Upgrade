import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    a = data[2:]
    total = 0
    for l in range(n):
        weight = 0
        inside = set()
        for r in range(l, n):
            weight += a[r]
            inside.add(a[r] % m)
            if weight % m in inside:
                total += 1
    print(total)


main()
