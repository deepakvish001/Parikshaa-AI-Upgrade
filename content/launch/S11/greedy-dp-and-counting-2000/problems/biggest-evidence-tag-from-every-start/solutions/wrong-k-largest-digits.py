import sys


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    mod = 1000000007
    total = 0
    for i in range(n - k + 1):
        picked = sorted(sorted(range(i, n), key=lambda j: (-int(s[j]), j))[:k])
        value = 0
        for j in picked:
            value = (value * 10 + int(s[j])) % mod
        total += value
    print(total % mod)


main()
