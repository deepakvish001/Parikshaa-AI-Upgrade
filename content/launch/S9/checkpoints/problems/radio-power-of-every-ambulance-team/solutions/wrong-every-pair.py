import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = sorted(int(v) for v in data[1:1 + n])
    mod = 1000000007
    two = [1] * (n + 1)
    for i in range(1, n + 1):
        two[i] = two[i - 1] * 2 % mod
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            g = j - i - 1
            size = 2 * two[g] + (g * two[g - 1] if g else 0)
            total = (total + size * (x[j] - x[i]) ** 2) % mod
    print(total)


main()
