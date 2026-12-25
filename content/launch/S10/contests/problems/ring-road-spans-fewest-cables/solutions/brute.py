import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = tuple(int(x) for x in data[1:])
    arcs = [tuple(range(n))]
    for s in range(n):
        for length in range(1, n):
            arcs.append(tuple((s + i) % n for i in range(length)))
    memo = {(0,) * n: 0}

    def solve(state):
        if state in memo:
            return memo[state]
        first = next(i for i in range(n) if state[i])
        best = 10**9
        for arc in arcs:
            if first in arc and all(state[i] for i in arc):
                left = list(state)
                for i in arc:
                    left[i] -= 1
                best = min(best, 1 + solve(tuple(left)))
        memo[state] = best
        return best

    print(solve(a))


main()
