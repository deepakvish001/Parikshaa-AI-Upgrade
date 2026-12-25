import sys


def next_loaded(tickets, events):
    # events holds (1, l, r, v), (2, l, r, v) and (3, p, k). Return the answers of type 3.
    n = len(tickets)
    size = 1
    while size < n:
        size *= 2
    top = [-1] * (2 * size)
    add = [0] * (2 * size)
    low = [0] * (2 * size)
    top[size:size + n] = tickets
    for node in range(size - 1, 0, -1):
        top[node] = max(top[2 * node], top[2 * node + 1])

    def apply(node, a, b):
        top[node] = max(top[node] + a, b)
        add[node] += a
        low[node] = max(low[node] + a, b)

    def push(node):
        if add[node] or low[node]:
            apply(2 * node, add[node], low[node])
            apply(2 * node + 1, add[node], low[node])
            add[node] = low[node] = 0

    def change(node, first, last, l, r, a):
        if r < first or last < l:
            return
        if l <= first and last <= r:
            apply(node, a, 0)
            return
        push(node)
        mid = (first + last) // 2
        change(2 * node, first, mid, l, r, a)
        change(2 * node + 1, mid + 1, last, l, r, a)
        top[node] = max(top[2 * node], top[2 * node + 1])

    def search(node, first, last, p, k):
        if last < p or top[node] < k:
            return -1
        if first == last:
            return first
        push(node)
        mid = (first + last) // 2
        found = search(2 * node, first, mid, p, k)
        if found < 0:
            found = search(2 * node + 1, mid + 1, last, p, k)
        return found

    answers = []
    for event in events:
        if event[0] == 3:
            found = search(1, 1, size, event[1], event[2])
            answers.append(found if found <= n else -1)
        else:
            kind, l, r, v = event
            change(1, 1, size, l, r, v if kind == 1 else -v)
        top_now = top[1]  # viz: event
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    tickets = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        kind = next(data)
        if kind == 3:
            events.append((kind, next(data), next(data)))
        else:
            events.append((kind, next(data), next(data), next(data)))
    print("\n".join(map(str, next_loaded(tickets, events))))


main()
