import sys


def shelf_order(p, copies):
    # p holds the pages of book 0, copies[j - 1] = (f, x, v) of book j. Return the book numbers in order.
    height = 0
    while (1 << height) < len(p):
        height += 1
    size = 1 << height
    # nodes 1..2*size-1: the tree of book 0; then height + 1 new nodes for each copy, from its root down
    end = 2 * size + len(copies) * (height + 1)
    left = [2 * i for i in range(size)] + [0] * (end - size)
    right = [2 * i + 1 for i in range(size)] + [0] * (end - size)
    rank = [0] * end
    rank[size:size + len(p)] = p
    root = [1]
    node = 2 * size
    for f, x, v in copies:
        old = root[f]
        root.append(node)
        for d in range(height - 1, -1, -1):
            if (x - 1) >> d & 1:
                left[node] = left[old]
                right[node] = node + 1
                old = right[old]
            else:
                left[node] = node + 1
                right[node] = right[old]
                old = left[old]
            node += 1
        rank[node] = v  # viz: copy
        node += 1
    base = 200001  # larger than every rank
    for d in range(height - 1, -1, -1):
        blocks = list(range(1 << d, 2 << d)) + list(range(2 * size + d, end, height + 1))
        pairs = [rank[left[b]] * base + rank[right[b]] for b in blocks]
        place = {pair: at for at, pair in enumerate(sorted(set(pairs)))}  # viz: level
        for b, pair in zip(blocks, pairs):
            rank[b] = place[pair]
    return sorted(range(len(root)), key=lambda j: rank[root[j]])


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    p = data[2:2 + n]
    copies = list(zip(data[2 + n::3], data[3 + n::3], data[4 + n::3]))
    print(*shelf_order(p, copies))


main()
