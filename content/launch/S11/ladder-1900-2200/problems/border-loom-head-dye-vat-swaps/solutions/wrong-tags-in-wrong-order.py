import sys


def run_head(table, border, orders):
    # table[x] = (next on R, next on G, next on B). orders: (kind, l, r, last).
    # Return the answers of the orders of kind 2.
    names = ["RGB", "RBG", "GRB", "GBR", "BRG", "BGR"]
    perms = [tuple("RGB".index(c) for c in word) for word in names]
    after = [[perms.index(tuple(a[b[c]] for c in range(3))) for b in perms] for a in perms]
    s = len(table)
    pad = bytes(208)
    # A node is 48 bytes: block i (8 bytes) is the state map under renaming i, stored as i * 8 + state.
    step = [bytes(row[c] for row in table) + bytes(range(s, 8)) for c in range(3)]
    n = len(border)
    size = 1
    while size < n:
        size *= 2
    tree = [bytes(range(48))] * (2 * size)
    leaf = [bytes(i * 8 + v for i, p in enumerate(perms) for v in step[p[c]]) for c in range(3)]
    for i, ch in enumerate(border):
        tree[size + i] = leaf["RGB".index(ch)]
    for node in range(size - 1, 0, -1):
        tree[node] = tree[2 * node].translate(tree[2 * node + 1] + pad)
    order = [bytes(after[i][p] * 8 + x for i in range(6) for x in range(8)) for p in range(6)]
    shift = []
    for p in range(6):
        moved = bytearray(256)
        for i in range(6):
            for x in range(8):
                moved[after[i][p] * 8 + x] = i * 8 + x
        shift.append(bytes(moved))
    tag = [0] * (2 * size)

    def apply(node, p):
        tree[node] = order[p].translate(tree[node] + pad).translate(shift[p])
        tag[node] = after[tag[node]][p]

    height = size.bit_length() - 1
    answers = []
    for kind, l, r, last in orders:
        lo, hi = l - 1 + size, r + size  # viz: order
        for d in range(height, 0, -1):
            for node in (lo >> d, (hi - 1) >> d):
                if tag[node]:
                    apply(2 * node, tag[node])
                    apply(2 * node + 1, tag[node])
                    tag[node] = 0
        left, right = [], []
        a, b = lo, hi
        while a < b:
            if a & 1:
                left.append(a)
                a += 1
            if b & 1:
                b -= 1
                right.append(b)
            a >>= 1
            b >>= 1
        if kind == 1:
            p = names.index(last)
            for node in left + right:
                apply(node, p)
            for d in range(1, height + 1):
                for node in (lo >> d, (hi - 1) >> d):
                    if not tag[node]:
                        tree[node] = tree[2 * node].translate(tree[2 * node + 1] + pad)
        else:
            x = int(last)
            for node in left + right[::-1]:
                x = tree[node][x]
            answers.append(x)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q, s = int(data[0]), int(data[1]), int(data[2])
    table = [tuple(int(v) for v in data[3 + 3 * i:6 + 3 * i]) for i in range(s)]
    at = 3 + 3 * s
    border = data[at]
    orders = []
    for i in range(q):
        kind, l, r, last = data[at + 1 + 4 * i:at + 5 + 4 * i]
        orders.append((int(kind), int(l), int(r), last))
    print("\n".join(map(str, run_head(table, border, orders))))


main()
