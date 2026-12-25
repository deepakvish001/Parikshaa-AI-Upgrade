import sys


def suffix_order(rank):
    # Sort the suffixes of a list of small numbers by doubling.
    n = len(rank)
    step = 1
    while True:
        wide = n + 1
        second = [x + 1 for x in rank[step:]] + [0] * min(step, n)
        key = [r * wide + q for r, q in zip(rank, second)]
        order = sorted(range(n), key=key.__getitem__)
        rank = [0] * n
        r, old = -1, -1
        for i in order:
            if key[i] != old:
                r += 1
                old = key[i]
            rank[i] = r
        if r == n - 1:
            return order, rank
        step *= 2


def two_colour(t, c):
    # Return the number of different patterns with at least two colours.
    m = len(t)
    beads = sum(c)
    blocks = list(zip(t, c))
    name = {b: i for i, b in enumerate(sorted(set(blocks)))}
    order, rank = suffix_order([name[b] for b in blocks])
    before = [0]  # beads before each block
    for size in c:
        before.append(before[-1] + size)
    same = [0] * m  # common beads of the suffix at block x and the one just before it in the order
    k = 0
    for x in range(m):
        if rank[x] == 0:
            k = 0
            continue
        y = order[rank[x] - 1]
        while x + k < m and y + k < m and blocks[x + k] == blocks[y + k]:
            k += 1
        same[x] = before[x + k] - before[x]
        if x + k < m and y + k < m and t[x + k] == t[y + k]:
            same[x] += min(c[x + k], c[y + k])
        k = max(0, k - 1)
    colours = sorted(set(t))
    last, low = dict.fromkeys(colours, -1), dict.fromkeys(colours, 0)
    now, done = dict.fromkeys(colours, 0), dict.fromkeys(colours, 0)
    left, right, common = [-1] * m, [-1] * m, [0] * m
    for x in order:
        h = same[x]
        for ch in colours:
            if low[ch] > h:
                low[ch] = h
        if x:
            ch = t[x - 1]
            left[x], common[x] = last[ch], same[x] if last[ch] >= 0 else 0
            if last[ch] >= 0:
                right[last[ch]] = x
            now[ch] += beads - before[x] - common[x]
            last[ch], low[ch] = x, beads
    answer = 0
    for i in sorted(range(m - 1), key=c.__getitem__):
        ch, x = t[i], i + 1
        answer += now[ch] * (c[i] - done[ch])  # viz: size
        done[ch] = c[i]
        a, b = left[x], right[x]
        now[ch] += common[x] - (beads - before[x])
        if a >= 0:
            right[a] = b
        if b >= 0:
            joined = min(common[x], common[b])
            now[ch] += common[b] - joined
            left[b], common[b] = a, joined
    return answer


def main():
    data = sys.stdin.read().split()
    print(two_colour(data[1], [int(x) for x in data[2:]]))


main()
