import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    m = 998244353
    hundredth = pow(100, -1, m)
    total = 0
    alive = 1
    for k in range(n):
        alive = 1
        for i in range(k):
            alive = alive * (100 - a[i]) % m * hundredth % m
        if k < n - 1:
            total = (total + alive) % m
    print((total + alive * 100 * pow(a[n - 1], -1, m)) % m)


main()
