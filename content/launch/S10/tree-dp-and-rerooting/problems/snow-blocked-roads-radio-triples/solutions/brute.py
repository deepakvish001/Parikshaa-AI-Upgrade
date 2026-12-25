import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    people = d[1:n + 1]
    par = d[n + 1:2 * n]
    total = 0
    for mask in range(1 << (n - 1)):
        root = list(range(n))
        for i in range(1, n):
            if mask >> (i - 1) & 1:
                root[i] = root[par[i - 1] - 1]
        size = [0] * n
        for i in range(n):
            size[root[i]] += people[i]
        total += sum(s ** 3 for s in size)
    print(total % 1000000007)


main()
