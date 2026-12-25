import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[1]
    aisles = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    memo = {}

    def best(used, at):
        if used == (1 << m) - 1:
            return 0, None
        key = (used, at)
        if key not in memo:
            found = (10**9, None)
            for i, (a, b) in enumerate(aisles):
                if not used >> i & 1:
                    cost = best(used | 1 << i, b)[0] + (a != at)
                    if cost < found[0]:
                        found = (cost, i)
            memo[key] = found
        return memo[key]

    rounds, used, at = [], 0, 0
    while used != (1 << m) - 1:
        i = best(used, at)[1]
        a, b = aisles[i]
        if a != at:
            rounds.append([])
        rounds[-1].append(i + 1)
        used |= 1 << i
        at = b
    print(len(rounds))
    for walk in rounds:
        print(len(walk), *walk)


main()
