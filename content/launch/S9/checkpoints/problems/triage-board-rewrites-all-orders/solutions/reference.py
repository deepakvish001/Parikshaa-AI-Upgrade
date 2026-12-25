import sys


M = 1000000007


def total_rewrites(s):
    # Return the rewrites added over all n! orders, modulo 1000000007.
    n = len(s)
    order = sorted(s, reverse=True)
    inverse = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inverse[i] = (M - (M // i) * inverse[M % i]) % M
    factorial = 1
    for i in range(2, n + 1):
        factorial = factorial * i % M
    total = 0
    group = n
    for i in range(n - 1, -1, -1):
        if i == n - 1 or order[i] != order[i + 1]:
            group = i + 1
        total = (total + factorial * inverse[group]) % M  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    print(total_rewrites([int(x) for x in data[1:]]))


main()
