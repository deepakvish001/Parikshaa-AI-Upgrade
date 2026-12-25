import sys


MOD = 1000000007


def first_wins(n, r, types):
    # types[i] is the list of jumps of type i.
    size = 5 ** 4

    def grundy(state, jumps):
        reached = [state // 5 ** (j - 1) % 5 for j in jumps]
        g = 0
        while g in reached:
            g += 1
        return g

    # state: the numbers of the next stones in base 5, the nearest one in the lowest digit
    cnt = {0: 1}
    front = [1, 0, 0, 0, 0]
    full = {}
    for behind in range(n):
        usable = [[j for j in jumps if j <= behind] for jumps in types]
        front = [0] * 5
        after = {}
        for state, ways in cnt.items():
            if behind < 4:
                values = [grundy(state, jumps) for jumps in usable]
            else:
                if state not in full:
                    full[state] = [grundy(state, jumps) for jumps in types]
                values = full[state]
            for g in values:
                to = (state * 5 + g) % size
                after[to] = (after.get(to, 0) + ways) % MOD
                front[g] += ways
        cnt = after  # viz: stone

    joined = [1] + [0] * 7
    for _ in range(r):
        fresh = [0] * 8
        for a, x in enumerate(joined):
            for b, y in enumerate(front):
                fresh[a ^ b] = (fresh[a ^ b] + x * y) % MOD
        joined = fresh
    return sum(joined[1:]) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r, t = data[:3]
    types, at = [], 3
    for _ in range(t):
        types.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    print(first_wins(n, r, types))


main()
