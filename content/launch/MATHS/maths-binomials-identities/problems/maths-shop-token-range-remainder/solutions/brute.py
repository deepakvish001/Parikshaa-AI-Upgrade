import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[0], data[1]
    for t in range(q):
        n, a, b = data[2 + 3 * t:5 + 3 * t]
        row = [1]
        for _ in range(n):
            row = [(x + y) % p for x, y in zip([0] + row, row + [0])]
        print(sum(row[a:b + 1]) % p)


main()
