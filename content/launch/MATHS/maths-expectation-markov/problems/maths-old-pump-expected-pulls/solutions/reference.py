import sys


def expected_pulls(n, a):
    # a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
    m = 998244353
    hundredth = pow(100, -1, m)
    alive = 1
    total = 0
    for i in range(n - 1):
        total = (total + alive) % m  # viz: pull
        alive = alive * (100 - a[i]) % m * hundredth % m
    tail = 100 * pow(a[n - 1], -1, m) % m
    return (total + alive * tail) % m


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    print(expected_pulls(n, a))


main()
