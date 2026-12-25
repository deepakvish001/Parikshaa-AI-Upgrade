import sys


def restore_heights(b):
    # b[i] is the taller neighbour of pillar i. Return the heights, or [] if no row matches.
    n = len(b)
    cap = [min(b[j] for j in (i - 1, i + 1) if 0 <= j < n) for i in range(n)]
    seen = [[] for _ in range(n + 1)]
    for i, v in enumerate(b):
        seen[v].append(i)
    heights = [0] * n
    for v in range(1, n + 1):
        at = seen[v]
        if not at:
            continue
        if len(at) > 2 or (len(at) == 2 and at[1] - at[0] != 2):
            return []
        spot = -1
        for i in (at[-1] - 1, at[0] + 1):
            if 0 <= i < n and cap[i] == v:
                spot = i
        if spot < 0:
            return []
        heights[spot] = v  # viz: must
    value = 1
    for i in sorted(range(n), key=lambda k: cap[k]):
        if heights[i]:
            continue
        value = 1
        while value in b or value in heights:
            value += 1
        if value > cap[i]:
            return []
        heights[i] = value  # viz: fill
        value += 1
    return heights


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        heights = restore_heights(data[at + 1:at + 1 + n])
        at += 1 + n
        print(" ".join(map(str, heights)) if heights else "-1")


main()
