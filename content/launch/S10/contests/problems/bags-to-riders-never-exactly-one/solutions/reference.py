import sys


M = 1000000007


def bag_plans(n, k):
    # Return the number of allowed plans modulo 1000000007.
    top = min(n, k)
    inverse = [0, 1]
    for x in range(2, top + 2):
        inverse.append((M - M // x) * inverse[M % x] % M)
    total = 0
    ways = 1
    for i in range(top + 1):
        term = ways * pow(k - i, n - i, M) % M  # viz: term
        total = (total - term if i % 2 else total + term) % M
        ways = ways * (k - i) % M * (n - i) % M * inverse[i + 1] % M
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(bag_plans(data[1 + 2 * i], data[2 + 2 * i]))


main()
