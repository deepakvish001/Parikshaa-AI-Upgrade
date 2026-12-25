import sys


def free_boxes(n, q, t, v, p):
    # order i (0-based) is (t[i], v[i], p[i]). Return the answers of the orders with t = 1.
    left, right, full = [0], [0], [0]

    def put(old, lo, hi, pos, value):
        node = len(full)
        left.append(left[old])
        right.append(right[old])
        full.append(value)
        if lo < hi:
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node] = put(left[old], lo, mid, pos, value)
            else:
                right[node] = put(right[old], mid + 1, hi, pos, value)
            full[node] = full[left[node]] + full[right[node]]
        return node

    def first_empty(node, start):
        lo, hi = 1, n
        spare = None
        while lo < hi:
            mid = (lo + hi) // 2
            if start <= mid:
                if full[right[node]] < hi - mid:
                    spare = (right[node], mid + 1, hi)
                node, hi = left[node], mid
            else:
                node, lo = right[node], mid + 1
        if not full[node]:
            return lo
        if spare is None:
            return -1
        node, lo, hi = spare
        while lo < hi:
            mid = (lo + hi) // 2
            if full[left[node]] < mid - lo + 1:
                node, hi = left[node], mid
            else:
                node, lo = right[node], mid + 1
        return lo

    root = [0]
    answers = []
    for i in range(q):
        base = root[v[i]]
        box, value = p[i], 0
        if t[i] == 1:
            box, value = first_empty(base, p[i]), 1
            answers.append(box)  # viz: order
        root.append(put(base, 1, n, box, value) if box > 0 else base)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    for x in free_boxes(n, q, data[2::3], data[3::3], data[4::3]):
        print(x)


main()
