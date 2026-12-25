import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    t = data[3:3 + n]
    f = data[3 + n:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if abs(t[i] - t[j]) <= w and (f[i] + f[j]) % m == 0:
                total += 1
    print(total)


main()
