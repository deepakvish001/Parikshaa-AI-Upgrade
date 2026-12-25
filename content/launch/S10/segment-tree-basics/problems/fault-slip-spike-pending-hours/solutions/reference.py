import sys


def pending_hours(slot, events):
    # events: (1, i, x) slot i becomes x, (2, l, r) question.
    n = len(slot)
    size = 1
    while size < n:
        size *= 2
    push = [0] * (2 * size)
    take = [0] * (2 * size)
    hours = [0] * (2 * size)

    def put(node, v):
        push[node] = 1 if v > 0 else 0
        take[node] = -v if v < 0 else 0
        hours[node] = v if v > 0 else 0

    def oldest(node, k):
        # hours of the k oldest slips that the block of this node leaves
        total = 0
        while node < size:
            left = 2 * node
            alive = push[left] - take[left + 1]
            if k <= alive:
                node = left
            else:
                if alive > 0:
                    total += hours[node] - hours[left + 1]
                    k -= alive
                node = left + 1
        return total + hours[node] if k else total

    def pull(node):
        left, right = 2 * node, 2 * node + 1
        alive = push[left] - take[right]
        if alive > 0:
            push[node] = alive + push[right]
            take[node] = take[left]
            hours[node] = hours[right] + (oldest(left, alive) if take[right] else hours[left])
        else:
            push[node] = push[right]
            take[node] = take[left] - alive
            hours[node] = hours[right]

    for i in range(n):
        put(size + i, slot[i])
    for node in range(size - 1, 0, -1):
        pull(node)

    answers = []
    for t, x, y in events:
        if t == 1:
            node = size + x - 1
            put(node, y)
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
        total = waiting = 0
        for node in (first + last[::-1])[::-1]:
            alive = push[node] - waiting  # viz: block
            if alive > 0:
                total += oldest(node, alive)
                waiting = take[node]
            else:
                waiting = take[node] - alive
        answers.append(total)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    slot = data[2:2 + n]
    rest = data[2 + n:]
    events = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print("\n".join(map(str, pending_hours(slot, events))))


main()
