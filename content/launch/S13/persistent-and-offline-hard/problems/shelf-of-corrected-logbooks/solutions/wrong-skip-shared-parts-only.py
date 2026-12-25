import sys
from functools import cmp_to_key


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    height = 0
    while (1 << height) < n:
        height += 1
    size = 1 << height
    end = 2 * size + q * (height + 1)
    left = [2 * i for i in range(size)] + [0] * (end - size)
    right = [2 * i + 1 for i in range(size)] + [0] * (end - size)
    value = [0] * end
    value[size:size + n] = data[2:2 + n]
    root = [1]
    node = 2 * size
    for j in range(q):
        f, x, v = data[2 + n + 3 * j:5 + n + 3 * j]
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
        value[node] = v
        node += 1

    def compare(i, j):
        todo = [(root[i], root[j])]
        while todo:
            a, b = todo.pop()
            if a == b:
                continue
            if left[a] == 0:
                if value[a] != value[b]:
                    return value[a] - value[b]
                continue
            todo.append((right[a], right[b]))
            todo.append((left[a], left[b]))
        return i - j

    print(*sorted(range(q + 1), key=cmp_to_key(compare)))


main()
