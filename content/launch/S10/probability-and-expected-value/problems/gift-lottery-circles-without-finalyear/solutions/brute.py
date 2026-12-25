import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    M = 998244353
    n = int(data[0])
    to = [int(x) - 1 for x in data[1:n + 1]]
    s = data[n + 1]
    givers = [i for i in range(n) if to[i] < 0]
    takers = [j for j in range(n) if j not in to]
    total = ways = 0
    for order in permutations(takers):
        full = list(to)
        for i, j in zip(givers, order):
            full[i] = j
        done = [False] * n
        for i in range(n):
            if done[i]:
                continue
            clean = True
            while not done[i]:
                done[i] = True
                if s[i] == "1":
                    clean = False
                i = full[i]
            total += clean
        ways += 1
    print(total % M * pow(ways, M - 2, M) % M)


main()
