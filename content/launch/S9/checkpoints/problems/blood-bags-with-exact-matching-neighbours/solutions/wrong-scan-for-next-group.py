import sys


def arrange(n, k, m, c):
    # c[0..k-1] are the bags of groups 1..k. Return the row as a list, or [] if impossible.
    blocks = n - m
    half = (blocks + 1) // 2
    if blocks < k or sum(min(x, half) for x in c) < blocks:
        return []
    own = [1] * k
    spare = blocks - k
    for g in range(k):
        more = min(spare, min(c[g], half) - 1)
        own[g] += more  # viz: share
        spare -= more
    slot = []
    left = own[:]
    last = -1
    for _ in range(blocks):
        pick = -1
        for g in range(k):
            if g != last and left[g] and (pick < 0 or left[g] > left[pick]):
                pick = g
        slot.append(pick)
        left[pick] -= 1
        last = pick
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
