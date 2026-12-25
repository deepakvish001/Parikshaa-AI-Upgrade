import sys


def best_margin(value, ropes):
    # value[i] is for peak i + 1, ropes is a list of pairs (u, v). Return the margin.
    n, m = len(value), len(ropes)
    around = [0] * n
    for i, (u, v) in enumerate(ropes):
        around[u - 1] |= 1 << i
        around[v - 1] |= 1 << i
    moves = [(1 << i, around[u - 1], around[v - 1], value[u - 1], value[v - 1])
             for i, (u, v) in enumerate(ropes)]
    best = [0] * (1 << m)
    for mask in range((1 << m) - 2, -1, -1):
        top = None
        for bit, at_u, at_v, coins_u, coins_v in moves:
            if mask & bit:
                continue
            after = mask | bit
            gain = 0
            if after & at_u == at_u:
                gain = coins_u
            if after & at_v == at_v:
                gain += coins_v
            score = gain + best[after] if gain else -best[after]
            if top is None or score > top:
                top = score
        best[mask] = top  # viz: set
    return best[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    value = data[2 : 2 + n]
    ends = data[2 + n :]
    print(best_margin(value, list(zip(ends[::2], ends[1::2]))))


main()
