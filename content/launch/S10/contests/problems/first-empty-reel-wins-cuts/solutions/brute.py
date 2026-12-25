import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = tuple(int(x) for x in data[2:])
    memo = {}

    def cut_wins(state, i, d):
        rest = list(state)
        rest[i] -= d
        if rest[i] == 0:
            return True
        return not wins(tuple(sorted(rest)))

    def wins(state):
        if state not in memo:
            memo[state] = any(cut_wins(state, i, d) for i in range(n) for d in range(1, min(k, state[i]) + 1))
        return memo[state]

    print(sum(1 for i in range(n) for d in range(1, min(k, a[i]) + 1) if cut_wins(a, i, d)))


main()
