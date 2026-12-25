import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    p = data[2:]
    tales = set()
    for mask in range(1, 1 << n):
        tale = tuple(p[i] for i in range(n) if mask >> i & 1)
        if all(abs(tale[i] - tale[i - 1]) <= d for i in range(1, len(tale))):
            tales.add(tale)
    print(len(tales) % 1000000007)


main()
