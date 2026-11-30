import sys
from bisect import bisect_right

ans = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    p = [int(data[2 + 2 * i]) for i in range(n)]
    c = [int(data[3 + 2 * i]) for i in range(n)]
    base = 2 + 2 * n
    b = [int(data[base + 2 * j]) for j in range(m)]
    s = [int(data[base + 1 + 2 * j]) for j in range(m)]
    # Python has no TreeMap. Sort the rooms by (price, -number) once: slot k holds the room
    # order[k]. A Fenwick tree marks which slots are open (in the sweep, not taken). The open
    # room with the largest price <= b, and the smallest number on a tie, is the LAST open slot
    # among the first bisect_right(keys, b) slots.
    order = sorted(range(n), key=lambda i: (p[i], -i))
    keys = [p[i] for i in order]
    slot = [0] * n
    for k, i in enumerate(order):
        slot[i] = k
    tree = [0] * (n + 1)
    top = 1 << n.bit_length()
    by_seats = sorted(range(n), key=lambda i: -c[i])
    ans.extend([-1] * m)
    nxt = 0
    for j in sorted(range(m), key=lambda j: (-s[j], j)):
        need, cap = s[j], b[j]
        # the sweep: every room that fits this family (and so every later one) becomes open
        while nxt < n and c[by_seats[nxt]] >= need:
            room = by_seats[nxt] + 1
            k = slot[room - 1] + 1
            while k <= n:
                tree[k] += 1
                k += k & -k
            nxt += 1                                                           # viz: open
        # how many open slots among the first `cut` slots (the rooms with price <= cap)
        cut = bisect_right(keys, cap)
        k, have = cut, 0
        while k > 0:
            have += tree[k]
            k -= k & -k
        if have == 0:
            ans[j] = -1                                                        # viz: none
            continue
        # walk down the tree to the slot that holds the have-th open room: the last one
        pos, step, r = 0, top, have
        while step:
            if pos + step <= n and tree[pos + step] < r:
                pos += step
                r -= tree[pos]
            step >>= 1
        room = order[pos] + 1
        k = pos + 1
        while k <= n:
            tree[k] -= 1
            k += k & -k
        ans[j] = room                                                          # viz: take
    sys.stdout.write("\n".join(map(str, ans)) + "\n")


main()
