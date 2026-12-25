import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    br = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    memo = {}

    def best(left, at, last):
        if not left:
            return 0, None
        key = (left, at, last)
        if key in memo:
            return memo[key]
        result = (m + 1, None)
        for e in range(m):
            if not left >> e & 1:
                continue
            u, v, c = br[e]
            for a, b in ((u, v), (v, u)):
                cost = 1
                if a == at and c != last:
                    cost = 0
                got = cost + best(left ^ 1 << e, b, c)[0]
                if got < result[0]:
                    result = (got, (e, a, b, cost))
        memo[key] = result
        return result

    rounds = []
    left, at, last = (1 << m) - 1, 0, ""
    while left:
        e, a, b, cost = best(left, at, last)[1]
        if cost:
            rounds.append([a])
        rounds[-1].append(e + 1)
        left, at, last = left ^ 1 << e, b, br[e][2]
    print(len(rounds))
    for r in rounds:
        print(r[0], len(r) - 1, *r[1:])


main()
