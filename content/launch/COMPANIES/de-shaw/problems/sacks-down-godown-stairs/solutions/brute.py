import sys


def moves(k, state):
    for i in range(k, len(state)):
        for c in range(1, state[i] + 1):
            nxt = list(state)
            nxt[i] -= c
            nxt[i - k] += c
            yield i, c, tuple(nxt)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    start = tuple(int(x) for x in data[2:2 + n])
    memo = {}

    def wins(state):
        if state not in memo:
            memo[state] = any(not wins(t) for _, _, t in moves(k, state))
        return memo[state]

    good = [(i, c) for i, c, t in moves(k, start) if not wins(t)]
    if good:
        print(len(good), *min(good))
    else:
        print(0)


main()
