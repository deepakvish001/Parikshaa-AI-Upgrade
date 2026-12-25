import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    total = [0] * (n + 1)
    for mask in range(1, 1 << n):
        chosen = [a[i] for i in range(n) if mask >> i & 1]
        spread = max(chosen) - min(chosen)
        total[len(chosen)] += spread * spread
    print(*[t % 998244353 for t in total[1:]])


main()
