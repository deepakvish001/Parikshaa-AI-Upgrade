import sys


def clear_stretches(m, drops):
    # m[c] is the filter size of dye c (m[0] unused). Return the number of clear stretches.
    mod = (1 << 61) - 1
    pick = random.Random()
    weight = [pick.randrange(1, mod) for _ in m]
    count = [0] * len(m)
    seen = {0: 1}
    state = 0
    total = 0
    for c in drops:
        count[c] += 1
        state += weight[c]
        if count[c] == m[c]:
            count[c] = 0
            state -= weight[c] * m[c]
        state %= mod
        total += seen.get(state, 0)  # viz: drop
        seen[state] = seen.get(state, 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    m = [0] + [int(x) for x in data[2:2 + k]]
    drops = [int(x) for x in data[2 + k:]]
    print(clear_stretches(m, drops))


import random

main()
