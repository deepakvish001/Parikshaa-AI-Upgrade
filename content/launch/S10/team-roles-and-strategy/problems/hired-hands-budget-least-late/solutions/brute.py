import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, budget = data[0], data[1]
    lots = [data[2 + 4 * i:6 + 4 * i] for i in range(n)]
    best = 10**18
    for cuts in itertools.product(*[range(lot[2] + 1) for lot in lots]):
        if sum(cuts[i] * lots[i][3] for i in range(n)) > budget:
            continue
        for order in itertools.permutations(range(n)):
            now = worst = 0
            for i in order:
                now += lots[i][0] - cuts[i]
                worst = max(worst, now - lots[i][1])
            best = min(best, worst)
    print(best)


import itertools
main()
