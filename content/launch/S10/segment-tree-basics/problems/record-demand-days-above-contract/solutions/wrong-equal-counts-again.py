import sys


def record_days(a, events):
    # events: (1, i, x, 0) day i becomes x, (2, l, r, h) question.
    n = len(a)
    size = 1
    while size < n:
        size *= 2
    top = [0] * (2 * size)
    days = [0] * (2 * size)
    total = [0] * (2 * size)

    def records(node, limit):
        # count and sum of the values that set a new record above limit
        count = summed = 0
        while node < size:
            if top[node] <= limit:
                return count, summed
            left = 2 * node
            if top[left] <= limit:
                node = left + 1
            else:
                count += days[node]
                summed += total[node]
                node = left
        if top[node] > limit:
            count += 1
            summed += top[node]
        return count, summed

    def pull(node):
        left, right = 2 * node, 2 * node + 1
        top[node] = max(top[left], top[right])
        days[node], total[node] = records(right, top[left] - 1)

    for i in range(n):
        top[size + i] = a[i]
    for node in range(size - 1, 0, -1):
        pull(node)

    answers = []
    for t, x, y, h in events:
        if t == 1:
            node = size + x - 1
            top[node] = y
            node //= 2
            while node:
                pull(node)
                node //= 2
            continue
        lo, hi = x - 1 + size, y + size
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
        record, count, summed = h, 0, 0
        for node in first + last[::-1]:
            c, s = records(node, record)
            count += c
            summed += s
            record = max(record, top[node])  # viz: block
        answers.append((count, summed - count * h))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    a = data[2:2 + n]
    rest = data[2 + n:]
    events = [tuple(rest[4 * i:4 * i + 4]) for i in range(q)]
    for count, extra in record_days(a, events):
        print(count, extra)


main()
