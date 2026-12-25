import sys


def highest_marks(height, w, queries):
    # queries: list of (l, r, k), positions from 1. Return the list of answers.
    n = len(height)
    left, right, head, tail, inner = [0], [0], [0], [0], [0]

    def node(a, b, front, back, tents):
        left.append(a)
        right.append(b)
        head.append(front)
        tail.append(back)
        inner.append(tents)
        return len(left) - 1

    def join(a, b, size_a, size_b):
        front = head[a]
        if front == size_a:
            front += head[b]
        back = tail[b]
        if back == size_b:
            back += tail[a]
        tents = inner[a] + inner[b]
        if head[a] < size_a and head[b] < size_b:
            tents += tail[a] // w + head[b] // w
        return node(a, b, front, back, tents)

    def build(low, high):
        if low == high:
            return node(0, 0, 0, 0, 0)
        mid = (low + high) // 2
        a = build(low, mid)
        b = build(mid + 1, high)
        return node(a, b, 0, 0, 0)

    def put(old, low, high, at):
        if low == high:
            return node(0, 0, 1, 1, 0)
        mid = (low + high) // 2
        a, b = left[old], right[old]
        if at <= mid:
            a = put(a, low, mid, at)
        else:
            b = put(b, mid + 1, high, at)
        return join(a, b, mid - low + 1, high - mid)

    root = build(0, n - 1)
    levels, roots = [], []
    order = sorted(range(n), key=lambda i: -height[i])
    for count, i in enumerate(order):
        root = put(root, 0, n - 1, i)  # viz: add
        if count + 1 == n or height[order[count + 1]] != height[i]:
            levels.append(height[i])
            roots.append(root)

    def tents_in(top, l, r):
        run = total = 0
        stack = [(top, 0, n - 1)]
        while stack:
            x, low, high = stack.pop()
            if l <= low and high <= r:
                size = high - low + 1
                if head[x] == size:
                    run += size
                else:
                    total += (run + head[x]) // w + inner[x]
                    run = tail[x]
                continue
            mid = (low + high) // 2
            if r > mid:
                stack.append((right[x], mid + 1, high))
            if l <= mid:
                stack.append((left[x], low, mid))
        return total + run // w

    answers = []
    for l, r, k in queries:
        if k * w > r - l + 1:
            answers.append(-1)
            continue
        first, last = 0, len(roots) - 1
        while first < last:
            mid = (first + last) // 2
            if tents_in(roots[mid], l - 1, r - 1) >= k:
                last = mid
            else:
                first = mid + 1
        answers.append(levels[first])
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, q = data[:3]
    height = data[3:n + 3]
    queries = [tuple(data[n + 3 + 3 * i: n + 6 + 3 * i]) for i in range(q)]
    print("\n".join(map(str, highest_marks(height, w, queries))))


main()
