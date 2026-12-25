import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    arcs = []
    for start in range(n):
        for length in range(1, n + 1):
            arcs.append(tuple((start + k) % n for k in range(length)))
    memo = {tuple([0] * n): 0}

    def solve(state):
        if state in memo:
            return memo[state]
        first = next(i for i in range(n) if state[i])
        best = 10 ** 9
        for arc in arcs:
            if first in arc and all(state[i] for i in arc):
                left = list(state)
                for i in arc:
                    left[i] -= 1
                best = min(best, 1 + solve(tuple(left)))
        memo[state] = best
        return best

    print(solve(tuple(data[1:n + 1])))


main()
