import sys


def visit_values(walks, S, gamma):
    first = [[] for _ in range(S)]
    every = [[] for _ in range(S)]
    for stalls, coins in walks:
        for i in range(len(stalls)):
            g = 0.0
            for j in range(i, len(coins)):
                g += coins[j] * gamma ** (j - i)
            every[stalls[i]].append(g)
            if stalls[i] not in stalls[:i]:
                first[stalls[i]].append(g)
    mean = lambda x: sum(x) / len(x) if x else 0.0
    return [mean(x) for x in first], [mean(x) for x in every]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, E, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        walks = []
        for _ in range(E):
            n = int(data[at])
            stalls = [int(x) for x in data[at + 1:at + 1 + n]]
            coins = [int(x) for x in data[at + 1 + n:at + 1 + 2 * n]]
            at += 1 + 2 * n
            walks.append((stalls, coins))
        for row in visit_values(walks, S, gamma):
            print(" ".join("%.6f" % x for x in row))


main()
