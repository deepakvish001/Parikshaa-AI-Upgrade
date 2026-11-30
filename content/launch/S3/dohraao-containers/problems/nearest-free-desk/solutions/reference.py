import sys

out = []
tree = []


def add(i, delta):
    n = len(tree) - 1
    while i <= n:
        tree[i] += delta
        i += i & -i


def prefix(i):
    s = 0
    while i > 0:
        s += tree[i]
        i -= i & -i
    return s


def kth(r):
    # the r-th free desk from the left (r >= 1): walk down the Fenwick tree
    n = len(tree) - 1
    at = 0
    step = 1 << n.bit_length()
    while step:
        nxt = at + step
        if nxt <= n and tree[nxt] < r:
            at = nxt
            r -= tree[nxt]
        step >>= 1
    return at + 1


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Python has no TreeSet. free[d] is 1 when desk d is free (a "." on the sheet). A Fenwick tree over free[] counts
    # the free desks up to any desk, and kth(r) finds the r-th free desk, both in O(log n).
    # So the free desk just below x and the one just above x come from 1 count and 2 walks.
    free = [0] + [1 if ch == 46 else 0 for ch in data[2]]      # 46 is "."
    tree.extend(free)
    for d in range(1, n + 1):
        p = d + (d & -d)
        if p <= n:
            tree[p] += tree[d]
    total = sum(free)
    pos = 3
    for k in range(q):
        op, x = data[pos], int(data[pos + 1])
        pos += 2
        if op == b"take":
            if free[x]:
                free[x] = 0
                add(x, -1)
                total -= 1                                                     # viz: take
        elif op == b"free":
            if not free[x]:
                free[x] = 1
                add(x, 1)
                total += 1                                                     # viz: free
        elif total == 0:
            out.append("NONE")                                                 # viz: none
        else:
            if free[x]:
                lo = hi = best = x
            else:
                c = prefix(x)                  # free desks below x (x itself is taken)
                lo = kth(c) if c > 0 else 0    # 0 means: no free desk below x
                hi = kth(c + 1) if c < total else 0
                if hi == 0 or (lo > 0 and x - lo <= hi - x):
                    best = lo
                else:
                    best = hi
            out.append(str(best))                                              # viz: pick
    sys.stdout.write("\n".join(out) + "\n")


main()
