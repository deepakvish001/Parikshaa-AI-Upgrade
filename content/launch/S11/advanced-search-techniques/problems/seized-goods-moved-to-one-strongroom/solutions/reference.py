import sys


def longest_run(B, x, w, f):
    # Return (length, start) with posts numbered from 1.
    n = len(x)
    boxes, moment = [0] * (n + 1), [0] * (n + 1)
    for i in range(n):
        boxes[i + 1] = boxes[i] + w[i]
        moment[i + 1] = moment[i] + w[i] * x[i]
    before, after = [-1] * n, [-1] * n
    last = -1
    for i in range(n):
        if f[i]:
            last = i
        before[i] = last
    last = -1
    for i in range(n - 1, -1, -1):
        if f[i]:
            last = i
        after[i] = last

    def cost(l, r, k):
        m = min(max(k, l - 1), r)
        left = x[k] * (boxes[m + 1] - boxes[l]) - (moment[m + 1] - moment[l])
        right = moment[r + 1] - moment[m + 1] - x[k] * (boxes[r + 1] - boxes[m + 1])
        return left + right

    best, start, l = 0, 0, 0
    for r in range(n):
        while l <= r:
            mid = bisect_left(boxes, (boxes[l] + boxes[r + 1] + 1) // 2, l + 1, r + 1) - 1
            left_room, right_room = before[mid], after[mid]
            if left_room >= 0 and cost(l, r, left_room) <= B:
                break
            if right_room >= 0 and cost(l, r, right_room) <= B:
                break
            l += 1  # viz: drop
        if r - l + 1 > best:
            best, start = r - l + 1, l + 1  # viz: best
    return best, start


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(*longest_run(d[1], d[2:2 + n], d[2 + n:2 + 2 * n], d[2 + 2 * n:]))


from bisect import bisect_left

main()
