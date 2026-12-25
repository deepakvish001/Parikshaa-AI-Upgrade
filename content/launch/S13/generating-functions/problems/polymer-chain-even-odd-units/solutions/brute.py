import sys


def main():
    n, a, b, c = map(int, sys.stdin.read().split())
    choose = [[1]]
    for i in range(n):
        row = choose[-1]
        choose.append([1] + [row[j] + row[j + 1] for j in range(i)] + [1])
    chains = [1] + [0] * n
    for kind in [0] * a + [1] * b + [2] * c:
        after = [0] * (n + 1)
        for old in range(n + 1):
            for used in range(n - old + 1):
                if kind == 2 or used % 2 == kind:
                    after[old + used] += chains[old] * choose[old + used][used]
        chains = after
    print(chains[n] % 998244353)


main()
