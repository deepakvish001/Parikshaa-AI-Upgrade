import sys


def column_matrix(p, s, w, g, h):
    cost = []
    for a in range(4):
        x, y = a & 1, a >> 1
        value = max(p, 0) if x == 0 else max(-p, 0)
        value += max(s, 0) if y == 0 else max(-s, 0)
        if x != y:
            value += w
        cost.append(value)
    ring = (0, g, h, g + h)
    return [cost[a] + ring[a ^ b] for a in range(4) for b in range(4)]


def join_blocks(a, b):
    b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15 = b
    out = []
    for row in (0, 4, 8, 12):
        x, y, z, t = a[row], a[row + 1], a[row + 2], a[row + 3]
        out += (min(x + b0, y + b4, z + b8, t + b12), min(x + b1, y + b5, z + b9, t + b13),
                min(x + b2, y + b6, z + b10, t + b14), min(x + b3, y + b7, z + b11, t + b15))
    return out


def best_deliveries(columns, changes):
    # columns[i] = (p, s, w, g, h); changes[j] = (i, p, s, w, g, h), i is 1-based.
    n = len(columns)
    size = 1
    while size < n:
        size *= 2
    far = 10**15
    none = [0 if a == b else far for a in range(4) for b in range(4)]
    tree = [none] * (2 * size)
    for i, column in enumerate(columns):
        tree[size + i] = column_matrix(*column)  # viz: leaf
    for node in range(size - 1, 0, -1):
        tree[node] = join_blocks(tree[2 * node], tree[2 * node + 1])
    answers = []
    for i, p, s, w, g, h in changes:
        node = size + i - 1
        tree[node] = column_matrix(p, s, w, g, h)
        node //= 2
        while node:
            tree[node] = join_blocks(tree[2 * node], tree[2 * node + 1])
            node //= 2
        root = tree[1]
        answers.append(min(root[0], root[5], root[10], root[15]))  # viz: answer
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    columns = [data[2 + 5 * i:7 + 5 * i] for i in range(n)]
    at = 2 + 5 * n
    changes = [data[at + 6 * j:at + 6 * j + 6] for j in range(q)]
    print("\n".join(map(str, best_deliveries(columns, changes))))


main()
