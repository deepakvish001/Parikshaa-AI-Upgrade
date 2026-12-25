import sys


def inspection_totals(k, reading, events):
    # events: (1, i, 0) switch meter i, (2, i, x) new reading, (3, l, r) walk.
    n = len(reading)
    size = 1
    while size < n:
        size *= 2
    cnt = [0] * (2 * size)
    sums = [[0] * k for _ in range(2 * size)]
    value = list(reading)
    live = [True] * n

    def pull(node):
        left = 2 * node
        shift = cnt[left] % k
        right = sums[left + 1]
        if shift:
            right = right[-shift:] + right[:-shift]
        cnt[node] = cnt[left] + cnt[left + 1]
        sums[node] = [a + b for a, b in zip(sums[left], right)]

    def set_leaf(i):
        node = size + i
        cnt[node] = 1 if live[i] else 0
        sums[node][0] = value[i] if live[i] else 0

    for i in range(n):
        set_leaf(i)
    for node in range(size - 1, 0, -1):
        pull(node)

    answers = []
    for t, a, b in events:
        if t != 3:
            if t == 1:
                live[a - 1] = not live[a - 1]
            else:
                value[a - 1] = b
                live[a - 1] = True
            set_leaf(a - 1)
            node = (size + a - 1) // 2
            while node:
                pull(node)
                node //= 2
            continue
        lo, hi = a - 1 + size, b + size
        first, last = [], []
        while lo < hi:
            if lo & 1:
                first.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                last.append(hi)
            lo //= 2
            hi //= 2
        before = total = 0
        for node in first + last[::-1]:
            total += sums[node][(k - 1 - before) % k]  # viz: take
            before += cnt[node]
        answers.append(total)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    reading = data[3:3 + n]
    rest = data[3 + n:]
    events = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print("\n".join(map(str, inspection_totals(k, reading, events))))


main()
