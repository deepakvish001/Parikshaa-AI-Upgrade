import sys


def count_stretches(n, events):
    # events holds (1, a, b) or (2, a, 0). Return the answer after each event.
    ids = n + len(events)
    troop = list(range(n))
    head = [-1] * ids
    size = [0] * ids
    nxt = [-1] * n
    prv = [-1] * n
    for i in range(n):
        head[i] = i
        size[i] = 1
    edges = n if n > 1 else 0

    def move(x, t):
        nonlocal edges
        old = troop[x]
        left, right = x - 1, (x + 1) % n
        edges -= (troop[left] != old) + (troop[right] != old)
        if prv[x] >= 0:
            nxt[prv[x]] = nxt[x]
        else:
            head[old] = nxt[x]
        if nxt[x] >= 0:
            prv[nxt[x]] = prv[x]
        size[old] -= 1
        troop[x] = t
        prv[x] = -1
        nxt[x] = head[t]
        if head[t] >= 0:
            prv[head[t]] = x
        head[t] = x
        size[t] += 1
        if n > 1:
            edges += (troop[left] != t) + (troop[right] != t)

    fresh = n
    out = []
    for kind, a, b in events:
        x = troop[a - 1]
        if kind == 1:
            y = troop[b - 1]
            if x != y:
                if size[x] < size[y]:
                    x, y = y, x
                while head[y] >= 0:
                    move(head[y], x)
        elif size[x] > 1:
            move(a - 1, fresh)
            fresh += 1
        out.append(edges - (troop[0] != troop[n - 1]) + 1)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    events = []
    at = 2
    for _ in range(q):
        if data[at] == 1:
            events.append((1, data[at + 1], data[at + 2]))
            at += 3
        else:
            events.append((2, data[at + 1], 0))
            at += 2
    print(*count_stretches(n, events), sep="\n")


main()
