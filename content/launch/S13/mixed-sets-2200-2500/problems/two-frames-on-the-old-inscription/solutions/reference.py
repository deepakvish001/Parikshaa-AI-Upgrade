import sys


def sorted_starts(s):
    # Returns the rank of every suffix, and the sparse table of the common starts of neighbours.
    n = len(s)
    k = 64
    pieces = [s[i : i + k] for i in range(n)]
    order = sorted(range(n), key=pieces.__getitem__)
    rank = [0] * n
    r = 0
    for a, b in zip(order, order[1:]):
        if pieces[a] != pieces[b]:
            r += 1
        rank[b] = r
    base = n + 1
    while r < n - 1:
        second = rank[k:] + [-1] * min(k, n)
        keys = [(a * base + b + 1) * n + i for i, (a, b) in enumerate(zip(rank, second))]
        keys.sort()
        r = -1
        last = -1
        for key in keys:
            if key // n != last:
                last = key // n
                r += 1
            rank[key % n] = r
        k *= 2
    order = [0] * n
    for i, r in enumerate(rank):
        order[r] = i
    common = [0] * max(1, n - 1)
    h = 0
    for i in range(n):
        if rank[i] == n - 1:
            h = 0
            continue
        j = order[rank[i] + 1]
        while i + h < n and j + h < n and s[i + h] == s[j + h]:
            h += 1
        common[rank[i]] = h
        if h:
            h -= 1
    table = [common]
    step = 1
    while 2 * step <= len(common):
        table.append(list(map(min, table[-1], table[-1][step:])))
        step *= 2
    return rank, table


def frame_pairs(s):
    n = len(s)
    if n == 1:
        return 0
    rank, table = sorted_starts(s)
    back_rank, back_table = sorted_starts(s[::-1])
    ways = now = 0
    stack = []
    for size in table[0]:
        many = 1
        while stack and stack[-1][0] >= size:
            old, times = stack.pop()
            now -= old * times
            many += times
        stack.append((size, many))
        now += size * many
        ways += now
    for d in range(1, (n - 1) // 2 + 1):
        p = 0  # viz: distance
        while p + d < n:
            if s[p] != s[p + d]:
                p += d
                continue
            a, b = rank[p], rank[p + d]
            if a > b:
                a, b = b, a
            h = (b - a).bit_length() - 1
            row = table[h]
            u, v = row[a], row[b - (1 << h)]
            ahead = u if u < v else v
            run = ahead
            if p:
                a, b = back_rank[n - p], back_rank[n - p - d]
                if a > b:
                    a, b = b, a
                h = (b - a).bit_length() - 1
                row = back_table[h]
                u, v = row[a], row[b - (1 << h)]
                run += u if u < v else v
            if run > d:
                ways -= (run - d) * (run - d + 1) // 2
            p = ((p + ahead) // d + 1) * d
    return ways


def main():
    print(frame_pairs(sys.stdin.read().split()[0]))


main()
