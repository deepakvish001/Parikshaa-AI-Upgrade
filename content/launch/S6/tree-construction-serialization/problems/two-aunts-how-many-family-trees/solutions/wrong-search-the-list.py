import sys


def count_families(first, last):
    # Return the number of trees modulo 1000000007.
    n = len(first)
    where = [0] * (n + 1)
    for i in range(n):
        where[last[i]] = i
    ways = 1
    for i in range(n - 1):
        p, c = first[i], first[i + 1]
        after = last.index(c) + 1
        single = after < n and last[after] == p
        ways = ways * (2 if single else 1) % 1000000007  # viz: pair
    return ways


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(count_families(data[1 : n + 1], data[n + 1 :]))


main()
