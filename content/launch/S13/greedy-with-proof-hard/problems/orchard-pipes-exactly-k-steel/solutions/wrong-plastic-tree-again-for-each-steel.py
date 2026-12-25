import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    kinds = ([], [])
    for i in range(m):
        u, v, c, s = data[2 + 4 * i:6 + 4 * i]
        kinds[s].append((c, u, v))
    missing = 10**12

    def top(group, x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    def finish(group):
        group = group[:]
        cost = 0
        for c, u, v in plastic:
            a, b = top(group, u), top(group, v)
            if a != b:
                group[a] = b
                cost += c - missing
        return cost

    plastic, steel = sorted(kinds[0]), sorted(kinds[1])
    group = list(range(n + 1))
    before = finish(group)
    total = missing * (n - 1) + before
    changes = []
    for c, u, v in steel:
        a, b = top(group, u), top(group, v)
        if a == b:
            continue
        group[a] = b
        now = finish(group)
        changes.append(c - missing + now - before)
        before = now
    changes.sort()
    answers = [-1] * n
    for k in range(len(changes) + 1):
        if k:
            total += changes[k - 1]
        if total < missing // 2:
            answers[k] = total
    print(*answers)


main()
