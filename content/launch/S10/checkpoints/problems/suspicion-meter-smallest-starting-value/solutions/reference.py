import sys


def smallest_starts(n, top, d, ops):
    # ops holds tuples (1, i, v) or (2, l, r, g). Return the list of answers.
    size = 1
    while size < n:
        size *= 2
    add = [0] * (2 * size)
    floor = [0] * (2 * size)
    ceil = [top] * (2 * size)

    def join(a1, f1, c1, a2, f2, c2):
        low = min(c2, max(f2, f1 + a2))
        high = min(c2, max(f2, c1 + a2))
        return a1 + a2, low, high

    def pull(k):
        a, b = 2 * k, 2 * k + 1
        add[k], floor[k], ceil[k] = join(add[a], floor[a], ceil[a], add[b], floor[b], ceil[b])

    add[size:size + n] = d
    for k in range(size - 1, 0, -1):
        pull(k)

    answers = []
    for op in ops:
        if op[0] == 1:
            k = size + op[1] - 1
            add[k] = op[2]
            k //= 2
            while k:
                pull(k)
                k //= 2
            continue
        g = op[3]
        lo, hi = op[1] - 1 + size, op[2] + size
        left = (0, 0, top)
        right = (0, 0, top)
        while lo < hi:
            if lo & 1:
                left = join(*left, add[lo], floor[lo], ceil[lo])  # viz: takel
                lo += 1
            if hi & 1:
                hi -= 1
                right = join(add[hi], floor[hi], ceil[hi], *right)  # viz: taker
            lo //= 2
            hi //= 2
        total, low, high = join(*left, *right)
        if g > high:
            answers.append(-1)
        elif g <= low:
            answers.append(0)
        else:
            answers.append(max(0, g - total))  # viz: ans
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, top = next(data), next(data), next(data)
    d = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        kind = next(data)
        ops.append((kind,) + tuple(next(data) for _ in range(2 if kind == 1 else 3)))
    for answer in smallest_starts(n, top, d, ops):
        print(answer)


main()
