import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = tuple(data[1:1 + n])
    b = data[1 + n:]
    memo = {}

    def moves(state):
        for i in range(n):
            for x in range(1, min(b[i], state[i]) + 1):
                yield state[:i] + (state[i] - x,) + state[i + 1:]

    def wins(state):
        if state not in memo:
            memo[state] = any(not wins(s) for s in moves(state))
        return memo[state]

    print(sum(1 for s in moves(a) if not wins(s)))


main()
