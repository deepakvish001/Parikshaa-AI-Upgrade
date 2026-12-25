import sys


MOD = 998244353


def expected_moves(width, beads):
    # beads[j] beads are in jar j. Return the expectation modulo MOD.
    m, n, total = len(width), sum(beads), sum(width)
    inverse = [0, 1]
    for x in range(2, max(n, 1000) + 1):
        inverse.append((MOD - MOD // x) * inverse[MOD % x] % MOD)
    # step = time from a beads to a + 1 beads
    #      = (n * total + a * (total - w) * step before) / ((n - a) * w)
    fixed = [n * total * inverse[n - a] % MOD for a in range(n)]
    back = [a * inverse[n - a] % MOD for a in range(n)]
    shares = 0  # sum of 1 / full
    value = 1 - m
    for j in range(m):
        w, have = width[j], beads[j]
        up, others = inverse[w], (total - w) * inverse[w] % MOD
        step, full, left = 0, 0, 0
        for a in range(n):
            step = (fixed[a] * up + back[a] * others % MOD * step) % MOD
            if a >= have:
                left += step  # time from now, full is the time from empty
            full += step  # viz: bead
        share = pow(full, MOD - 2, MOD)
        shares += share
        value += left * share
    return value % MOD * pow(shares, MOD - 2, MOD) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    print(expected_moves(data[2 : 2 + m], data[2 + m : 2 + 2 * m]))


main()
