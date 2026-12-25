import sys


def count_shelves(counts):
    # counts[0] is flavour 1. Return the number of shelves modulo 1000000007.
    mod = 1000000007
    if counts[0] == 0:
        return 0
    left = list(counts)
    left[0] -= 1
    size = sum(left)
    table = [[1]]
    for i in range(1, size + 1):
        above = table[-1]
        table.append([1] + [(above[j - 1] + above[j]) % mod for j in range(1, i)] + [1])
    fact = [1]
    for i in range(1, size + 1):
        fact.append(fact[-1] * i % mod)
    ways = fact[size]
    for c in left:
        ways //= fact[c]
    return ways % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_shelves(data[1:]))


main()
