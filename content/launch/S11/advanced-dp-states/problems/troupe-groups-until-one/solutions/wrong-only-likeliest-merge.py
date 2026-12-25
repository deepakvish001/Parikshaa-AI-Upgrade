import sys


def expected_evenings(sizes):
    n = sum(sizes)
    pairs = n * (n - 1) // 2
    memo = {}

    def solve(state):
        if len(state) == 1:
            return 0.0
        if state in memo:
            return memo[state]
        count = {}
        for s in state:
            count[s] = count.get(s, 0) + 1
        values = list(count)
        useful = (n * n - sum(s * s for s in state)) // 2
        later = 0.0
        best = 0
        for i, x in enumerate(values):
            for y in values[i:]:
                ways = count[x] * (count[x] - 1) // 2 if x == y else count[x] * count[y]
                if ways:
                    rest = list(state)
                    rest.remove(x)
                    rest.remove(y)
                    rest.append(x + y)
                    rest.sort()
                    if ways * x * y > best:
                        best = ways * x * y
                        later = useful * solve(tuple(rest))
        memo[state] = result = (pairs + later) / useful  # viz: done
        return result

    return solve(tuple(sorted(sizes)))


def main():
    data = sys.stdin.read().split()
    print("%.9f" % expected_evenings([int(x) for x in data[1:]]))


main()
