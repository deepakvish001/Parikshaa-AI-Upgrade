import sys


def urgent_files(entries):
    # entries: lists [1, a, b, w], [2, k] or [3, A, B]. Return a list of (urgency, count).
    files = []
    asks = []
    for entry in entries:
        if entry[0] == 1:
            files.append([entry[1], entry[2], entry[3], len(asks), -1])  # viz: put
        elif entry[0] == 2:
            files[entry[1] - 1][4] = len(asks)  # viz: take
        else:
            asks.append((entry[1], entry[2]))  # viz: ask
    m = len(asks)
    size = 1
    while size < m:
        size *= 2
    at_files = [[] for _ in range(2 * size)]
    at_asks = [[] for _ in range(2 * size)]
    for a, b, w, lo, hi in sorted(files):
        left = lo + size
        right = (m if hi < 0 else hi) + size
        while left < right:
            if left & 1:
                at_files[left].append((a, b, w))
                left += 1
            if right & 1:
                right -= 1
                at_files[right].append((a, b, w))
            left >>= 1
            right >>= 1
    for i in sorted(range(m), key=lambda j: asks[j][0]):
        node = i + size
        while node:
            if at_files[node]:
                at_asks[node].append(i)
            node >>= 1
    best = [0] * m
    many = [0] * m
    top = 100001
    high = [0] * top
    times = [0] * top
    for node in range(1, 2 * size):
        if not at_asks[node]:
            continue
        group = at_files[node]
        have = len(group)
        p = 0
        touched = []
        for i in at_asks[node]:
            claim, days = asks[i]
            while p < have and group[p][0] <= claim:
                x = 100001 - group[p][1]
                w = group[p][2]
                while x < top:
                    if w > high[x]:
                        high[x] = w
                        times[x] = 1
                        touched.append(x)
                    elif w == high[x]:
                        times[x] += 1
                    x += x & -x
                p += 1
            x = 100001 - days
            u = best[i]
            c = many[i]
            while x:
                if high[x] > u:
                    u = high[x]
                    c = times[x]
                elif high[x] == u:
                    c += times[x]
                x &= x - 1
            best[i] = u
            many[i] = c
        for x in touched:
            high[x] = 0
            times[x] = 0
    return list(zip(best, many))


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    q = next(data)
    entries = []
    for _ in range(q):
        kind = next(data)
        need = 3 if kind == 1 else 1 if kind == 2 else 2
        entries.append([kind] + [next(data) for _ in range(need)])
    for urgency, how_many in urgent_files(entries):
        print(urgency, how_many)


main()
