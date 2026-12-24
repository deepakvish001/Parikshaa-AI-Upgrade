import sys


def cheapest_mirror(price, s):
    n = len(s)
    cost = [price[ord(c) - 97] for c in s]
    row = [0] * n
    for i in range(n - 2, -1, -1):
        inner = 0
        for j in range(i + 1, n):
            keep = row[j]
            if s[i] == s[j]:
                row[j] = inner
            else:
                row[j] = min(keep + cost[j], row[j - 1] + cost[i])
            inner = keep  # viz: cell
    return row[n - 1]


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[:26]]
    print(cheapest_mirror(price, data[26]))


main()
