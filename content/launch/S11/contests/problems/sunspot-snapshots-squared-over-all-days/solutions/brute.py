import sys


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    p = sorted(int(x) for x in data[2:])
    total = 0
    for mask in range(1 << n):
        k, edge = 0, -1
        for i in range(n):
            if mask >> i & 1 and p[i] > edge:
                k += 1
                edge = p[i] + L
        total += k * k
    print(total % 998244353)


main()
