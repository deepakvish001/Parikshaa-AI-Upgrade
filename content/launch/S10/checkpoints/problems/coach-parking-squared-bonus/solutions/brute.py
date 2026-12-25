import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:]
    M = 998244353
    hundred = pow(100, M - 2, M)
    total = 0
    for mask in range(1 << n):
        chance, run, coaches = 1, 0, 0
        for i in range(n):
            if mask >> i & 1:
                chance = chance * a[i] * hundred % M
                run += 1
                if run == k:
                    coaches += 1
                    run = 0
            else:
                chance = chance * (100 - a[i]) * hundred % M
                run = 0
        total = (total + chance * coaches * coaches) % M
    print(total)


main()
