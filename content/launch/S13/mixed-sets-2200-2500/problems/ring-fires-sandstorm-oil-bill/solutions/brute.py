import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    M = 998244353
    expect = [0] * (1 << n)
    for burning in range(1, 1 << n):
        total = count = 0
        for i in range(n):
            if not burning >> i & 1:
                continue
            count += 1
            chain = {i}
            for way in (1, -1):
                j = (i + way) % n
                while burning >> j & 1 and j not in chain:
                    chain.add(j)
                    j = (j + way) % n
            total += sum(a[j] for j in chain) ** 2 + expect[burning ^ 1 << i]
        expect[burning] = total * pow(count, M - 2, M) % M
    print(expect[-1])


main()
