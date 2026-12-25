import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    M = 998244353
    n, q = data[0], data[1]
    t = data[2:2 + n]
    a = data[2 + n:2 + 2 * n]
    hundred = pow(100, M - 2, M)
    for j in range(q):
        l, r = data[2 + 2 * n + 2 * j], data[3 + 2 * n + 2 * j]
        value = back = 0
        for i in range(r - 1, l - 2, -1):
            p = a[i] * hundred % M
            value = (t[i] + p * value) % M
            back = (p * back + 1 - p) % M
        print(value * pow((1 - back) % M, M - 2, M) % M)


main()
