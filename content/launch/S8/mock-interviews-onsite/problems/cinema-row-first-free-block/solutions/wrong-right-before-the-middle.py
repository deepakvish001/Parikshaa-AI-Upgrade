import sys


def seat_desk(n, ops):
    # ops: ("B", 0, k) or ("L", x, k). Return the answers of the B requests.
    left = [0] * (4 * n)
    right = [0] * (4 * n)
    best = [0] * (4 * n)
    lazy = [-1] * (4 * n)  # -1 none, 0 book all, 1 free all

    def fill(node, size, free):
        left[node] = right[node] = best[node] = size if free else 0
        lazy[node] = free

    def push(node, lo, mid, hi):
        if lazy[node] >= 0:
            fill(2 * node, mid - lo + 1, lazy[node])
            fill(2 * node + 1, hi - mid, lazy[node])
            lazy[node] = -1

    def paint(node, lo, hi, a, b, free):
        if a <= lo and hi <= b:
            fill(node, hi - lo + 1, free)
            return
        mid = (lo + hi) // 2
        push(node, lo, mid, hi)
        x, y = 2 * node, 2 * node + 1
        if a <= mid:
            paint(x, lo, mid, a, b, free)
        if b > mid:
            paint(y, mid + 1, hi, a, b, free)
        left[node] = left[x] if left[x] < mid - lo + 1 else left[x] + left[y]
        right[node] = right[y] if right[y] < hi - mid else right[y] + right[x]
        best[node] = max(best[x], best[y], right[x] + left[y])

    def first(node, lo, hi, k):
        if lo == hi:
            return lo
        mid = (lo + hi) // 2
        push(node, lo, mid, hi)
        if best[2 * node] >= k:
            return first(2 * node, lo, mid, k)
        if best[2 * node + 1] < k and right[2 * node] + left[2 * node + 1] >= k:
            return mid - right[2 * node] + 1
        return first(2 * node + 1, mid + 1, hi, k)

    fill(1, n, 1)
    answers = []
    for kind, x, k in ops:
        if kind == "B":
            seat = first(1, 1, n, k) if best[1] >= k else 0
            if seat:
                paint(1, 1, n, seat, seat + k - 1, 0)
            answers.append(seat)
        else:
            paint(1, 1, n, x, x + k - 1, 1)
        longest = best[1]  # viz: request
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    ops, i = [], 2
    for _ in range(q):
        if data[i] == "B":
            ops.append(("B", 0, int(data[i + 1])))
            i += 2
        else:
            ops.append(("L", int(data[i + 1]), int(data[i + 2])))
            i += 3
    print(*seat_desk(n, ops))


main()
