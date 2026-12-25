import sys


def merge_trees(val, left, right, a, b):
    # node 0 means "no node". Return the root of the merged tree.
    if a == 0:
        return b
    if b == 0:
        return a
    stack = [(a, b)]
    while stack:
        x, y = stack.pop()
        val[x] += val[y]  # viz: add
        if left[x] == 0 or val[left[x]] == 0:
            left[x] = left[y]  # viz: take
        elif left[y]:
            stack.append((left[x], left[y]))
        if right[x] == 0 or val[right[x]] == 0:
            right[x] = right[y]
        elif right[y]:
            stack.append((right[x], right[y]))
    return a


def main():
    data = sys.stdin.read().split()
    val, left, right = [0], [0], [0]
    roots = []
    at = 0
    for _ in range(2):
        k = int(data[at])
        at += 1
        base = len(val) - 1
        roots.append(base + 1 if k else 0)
        for _ in range(k):
            value, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
            at += 3
            val.append(value)
            left.append(base + l if l else 0)
            right.append(base + r if r else 0)
    root = merge_trees(val, left, right, roots[0], roots[1])
    order = [root] if root else []
    lines = []
    for node in order:
        ids = []
        for child in (left[node], right[node]):
            if child:
                order.append(child)
                ids.append(len(order))
            else:
                ids.append(0)
        lines.append(f"{val[node]} {ids[0]} {ids[1]}")
    print(len(order))
    if lines:
        print("\n".join(lines))


main()
