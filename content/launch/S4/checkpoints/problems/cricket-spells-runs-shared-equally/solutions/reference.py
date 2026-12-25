import sys


def even_spells(n, k, L, r):
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = (pre[i] + r[i]) % k
    seen = [0] * k
    good = 0
    for j in range(L, n + 1):
        seen[pre[j - L]] += 1
        good += seen[pre[j]]  # viz: end
    return good


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, L = data[:3]
    print(even_spells(n, k, L, data[3:]))


main()
