import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1::2]]
    h = [int(x) for x in data[2::2]]
    mod = 998244353
    gone = [0] * n
    for i in range(n):
        for j in range(n):
            if w[j] <= w[i] and h[j] <= h[i]:
                gone[i] |= 1 << j
    value = [0] * (1 << n)
    for left in range(1, 1 << n):
        size = 0
        total = 0
        for i in range(n):
            if (left >> i) & 1:
                size += 1
                total += 1 + value[left & ~gone[i]]
        value[left] = total * pow(size, mod - 2, mod) % mod
    print(value[(1 << n) - 1])


main()
