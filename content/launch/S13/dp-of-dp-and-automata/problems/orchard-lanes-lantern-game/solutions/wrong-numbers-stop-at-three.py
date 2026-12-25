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

    everything = zero = 0
    for x in range(4):
        value = sum(-v if bin(g & x).count("1") % 2 else v for g, v in enumerate(front))
        power = pow(value % MOD, r, MOD)
        if x == 0:
            everything = power
        zero += power
    return (everything - zero * pow(4, MOD - 2, MOD)) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r, t = data[:3]
    types, at = [], 3
    for _ in range(t):
        types.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    print(first_wins(n, r, types))


main()
