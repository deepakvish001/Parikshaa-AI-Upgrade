import sys


def best_dig(n, l, m, r, g, h, a):
    low = -(10**18)
    p = [0] + list(accumulate(a))
    free = [0] * (n + 1)
    short, long = [low] * (n + 1), [low] * (n + 1)
    near, far = deque(), deque()
    answer = 0
    for e in range(1, n + 1):
        if e > 1:
            best = free[e - 1]
            if e - 1 - g >= 1:
                best = max(best, short[e - 1 - g])
            if e - 1 - h >= 1:
                best = max(best, long[e - 1 - h])
            free[e] = best
        s = e - l + 1
        if s >= 1:
            key = free[s] - p[s - 1]
            while near and near[-1][1] <= key:
                near.pop()
            near.append((s, key))
        while near and near[0][0] < e - m + 1:
            near.popleft()
        s = e - m
        if s >= 1:
            key = free[s] - p[s - 1]
            while far and far[-1][1] <= key:
                far.pop()
            far.append((s, key))
        while far and far[0][0] < e - r + 1:
            far.popleft()
        if near:
            short[e] = p[e] + near[0][1]
        if far:
            long[e] = p[e] + far[0][1]
        answer = max(answer, short[e], long[e])  # viz: hour
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, l, m, r, g, h = data[:6]
    print(best_dig(n, l, m, r, g, h, data[6:]))


from collections import deque
from itertools import accumulate
main()
