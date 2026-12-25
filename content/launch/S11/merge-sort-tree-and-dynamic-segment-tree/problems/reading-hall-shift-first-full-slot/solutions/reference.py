import sys


def first_full_slot(n, change, events):
    # events: (1, i, v) or (2, l, c). Return the answer of every event of type 2.
    size = 1
    while size < n:
        size *= 2
    total = [0] * (2 * size)
    best = [0] * (2 * size)
    total[size:size + n] = change
    best[size:size + n] = change

    def pull(v):
        total[v] = total[2 * v] + total[2 * v + 1]
        best[v] = max(best[2 * v], total[2 * v] + best[2 * v + 1])

    for v in range(size - 1, 0, -1):
        pull(v)

    def find(l, c):
        node, acc = l - 1 + size, 0
        while True:
            while node % 2 == 0:
                node //= 2
            if acc + best[node] >= c:
                while node < size:
                    node *= 2
                    if acc + best[node] < c:
                        acc += total[node]
                        node += 1
                return node - size + 1  # viz: found
            acc += total[node]  # viz: skip
            node += 1
            if node & (node - 1) == 0:
                return -1

    out = []
    for t, a, b in events:
        if t == 2:
            out.append(find(a, b))
            continue
        v = size + a - 1
        total[v] = best[v] = b  # viz: fix
        v //= 2
        while v:
            pull(v)
            v //= 2
    return out


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    change = [next(data) for _ in range(n)]
    events = [(next(data), next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, first_full_slot(n, change, events))))


main()
