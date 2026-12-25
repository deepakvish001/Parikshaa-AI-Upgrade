import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, n = data[0], data[1]
    keys = data[2:]
    count = [0] * p
    for i in range(n):
        a = keys[i]
        for j in range(i + 1, n):
            count[a * keys[j] % p] += 1
    print(*[c % 998244353 for c in count])


main()
