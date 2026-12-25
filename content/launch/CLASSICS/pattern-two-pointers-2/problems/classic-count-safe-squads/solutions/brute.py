import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    speed = [int(x) for x in data[2:]]
    total = 0
    for mask in range(1, 1 << n):
        group = [speed[i] for i in range(n) if mask >> i & 1]
        if min(group) + max(group) <= limit:
            total += 1
    print(total % 998244353)


main()
