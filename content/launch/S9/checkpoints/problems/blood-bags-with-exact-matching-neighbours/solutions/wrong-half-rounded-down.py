import sys


def arrange(n, k, m, c):
    # c[0..k-1] are the bags of groups 1..k. Return the row as a list, or [] if impossible.
    blocks = n - m
    half = max(1, blocks // 2)
    if blocks < k or sum(min(x, half) for x in c) < blocks:
        return []
    own = [1] * k
    spare = blocks - k
    for g in range(k):
        more = min(spare, min(c[g], half) - 1)
        own[g] += more  # viz: share
        spare -= more
    slot = [0] * blocks
    at = 0
    for g in sorted(range(k), key=lambda i: -own[i]):
        for _ in range(own[g]):
            slot[at] = g
            at += 2
            if at >= blocks:
                at = 1
    row = []
    seen = [False] * k
    for g in slot:
        size = 1 if seen[g] else c[g] - own[g] + 1
        seen[g] = True
        row.extend([g + 1] * size)
    return row


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    c = [int(x) for x in data[3:3 + k]]
    row = arrange(n, k, m, c)
    print(*row) if row else print(-1)


main()
