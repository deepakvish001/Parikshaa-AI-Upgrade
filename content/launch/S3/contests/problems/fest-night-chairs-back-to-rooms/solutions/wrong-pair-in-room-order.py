import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    balance = {}
    for i in range(data[0]):
        a, b = data[1 + 2 * i], data[2 + 2 * i]
        balance[a] = balance.get(a, 0) - 1
        balance[b] = balance.get(b, 0) + 1
    extra = [r for r in sorted(balance) for _ in range(balance[r])]
    missing = [r for r in sorted(balance) for _ in range(-balance[r])]
    print(sum(1 if a // 100 == b // 100 else 3 for a, b in zip(extra, missing)))


main()
