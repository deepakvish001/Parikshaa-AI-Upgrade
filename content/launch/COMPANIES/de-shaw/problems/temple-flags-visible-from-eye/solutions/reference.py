import sys


def count_seen(heights, events):
    # events are (1, i, v) or (2, l, e), poles numbered from 1. Return the answers of type 2.
    n = len(heights)
    size = 1
    while size < n:
        size *= 2
    top = [0] * (2 * size)
    seen = [0] * (2 * size)
    for i, height in enumerate(heights):
        top[size + i] = height
        seen[size + i] = 1
    def count(node, eye):
        total = 0
        while True:
            if top[node] <= eye:
                return total
            if node >= size:
                return total + 1
            left = 2 * node
            if top[left] <= eye:
                node = left + 1
            else:
                total += seen[node] - seen[left]
                node = left
    def pull(node):
        left = 2 * node
        low, high = top[left], top[left + 1]
        top[node] = low if low >= high else high
        seen[node] = seen[left] + (count(left + 1, low) if high > low else 0)
    for node in range(size - 1, 0, -1):
        pull(node)
    answers = []
    for kind, x, y in events:
        if kind == 1:
            node = size + x - 1
            top[node] = y
            node //= 2
            while node:
                pull(node)
                node //= 2
            continue
        node, eye, total = size + x - 1, y, 0
        while node:
            total += count(node, eye)  # viz: block
            if top[node] > eye:
                eye = top[node]
            while node & 1:
                node //= 2
            if node:
                node += 1
        answers.append(total)
    return answers
def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    heights = data[2:2 + n]
    rest = data[2 + n:]
    events = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, count_seen(heights, events))))
main()
