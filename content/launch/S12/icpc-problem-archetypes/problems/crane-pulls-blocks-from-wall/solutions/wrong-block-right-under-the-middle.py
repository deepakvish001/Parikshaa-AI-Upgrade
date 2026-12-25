import sys
from bisect import bisect_left, bisect_right


def pull_blocks(level, left, right, orders):
    # Blocks are 1-based in orders; level, left and right are 0-indexed lists. Return one number per order.
    n = len(level)
    order = sorted(range(n), key=lambda i: (level[i], left[i]))
    lefts = [left[i] for i in order]
    rights = [right[i] for i in order]
    start = [0] * (n + 2)
    for h in level:
        start[h + 1] += 1
    for h in range(1, n + 2):
        start[h] += start[h - 1]
    low, high = [0] * n, [-1] * n
    above = [range(0)] * n
    for i in range(n):
        h = level[i]
        if h > 1:
            a, z = start[h - 1], start[h]
            low[i] = bisect_right(rights, left[i], a, z)
            high[i] = bisect_left(lefts, right[i], a, z) - 1
        if h < n:
            a, z = start[h + 1], start[h + 2] if h + 2 <= n + 1 else n
            above[i] = range(bisect_right(rights, left[i], a, z), bisect_left(lefts, right[i], a, z))
    gone = [False] * n

    def falls(i):
        a, z = low[i], high[i]
        while a <= z and gone[order[a]]:
            a += 1
        while a <= z and gone[order[z]]:
            z -= 1
        low[i], high[i] = a, z
        if a > z:
            return True
        middle = left[i] + right[i]
        if not any(not gone[order[k]] and 2 * lefts[k] <= middle <= 2 * rights[k] for k in range(a, z + 1)):
            return True
        return middle < 2 * max(left[i], lefts[a]) or middle > 2 * min(right[i], rights[z])

    answers = []
    for b in orders:
        if gone[b - 1]:
            total = -1
        else:
            gone[b - 1] = True
            stack = [b - 1]
            total = 0
            while stack:
                x = stack.pop()
                for k in above[x]:
                    i = order[k]
                    if not gone[i] and falls(i):  # viz: check
                        gone[i] = True
                        stack.append(i)
                        total += 1
        answers.append(total)  # viz: order
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    end = 2 + 3 * n
    for value in pull_blocks(data[2:end:3], data[3:end:3], data[4:end:3], data[end:end + q]):
        print(value)


main()
