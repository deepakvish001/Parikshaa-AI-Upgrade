import sys


def pack_order(n, s, u, v):
    # Telescopes are 1..n. Return the packing order, or an empty list.
    near = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        near[a].append(b)
        near[b].append(a)
    want = [0] + [1 - flag for flag in s]
    left = [len(row) for row in near]
    gone = [False] * (n + 1)
    after = [[] for _ in range(n + 1)]
    wait = [0] * (n + 1)

    def before(a, b):
        after[a].append(b)
        wait[b] += 1

    leaves = [i for i in range(1, n + 1) if left[i] == 1]
    for a in leaves:
        gone[a] = True
        for b in near[a]:
            if not gone[b]:
                if want[a]:
                    before(b, a)
                else:
                    before(a, b)
                    want[b] ^= 1
                left[b] -= 1
                if left[b] == 1:
                    leaves.append(b)  # viz: fix
    start = next(i for i in range(1, n + 1) if not gone[i])
    loop = [start]
    last, here = 0, start
    while True:
        step = next(b for b in near[here] if not gone[b] and b != last)
        if step == start:
            break
        loop.append(step)
        last, here = here, step
    if all(want[a] for a in loop):
        return []
    forward = 0
    turns = []
    for a in loop:
        forward ^= want[a] ^ 1
        turns.append(forward)
    if forward:
        return []
    for k, a in enumerate(loop):
        b = loop[(k + 1) % len(loop)]
        if turns[k]:
            before(a, b)  # viz: fix
        else:
            before(b, a)  # viz: fix
    order = []
    taken = [False] * (n + 1)
    for _ in range(n):
        a = 0
        for i in range(n, 0, -1):
            if not taken[i] and wait[i] == 0:
                a = i
        if not a:
            break
        taken[a] = True
        order.append(a)
        for b in after[a]:
            wait[b] -= 1
    return order


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    s = data[1:n + 1]
    u = data[n + 1::2]
    v = data[n + 2::2]
    order = pack_order(n, s, u, v)
    if order:
        print(*order)
    else:
        print(-1)


main()
