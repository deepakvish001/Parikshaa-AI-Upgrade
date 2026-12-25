import sys
from math import atan2, gcd


def best_two_beams(planes):
    merged = {}
    for x, y, w in planes:
        g = gcd(x, y)
        key = (x // g, y // g)
        merged[key] = merged.get(key, 0) + w
    rays = sorted(merged, key=lambda p: atan2(p[1], p[0]))
    k = len(rays)
    reach = [0] * (2 * k)
    r = 0
    for i in range(2 * k):
        r = max(r, i)
        ux, uy = rays[i % k]
        while r + 1 < i + k:
            vx, vy = rays[(r + 1) % k]
            if ux * vy - uy * vx < 0 or ux * vx + uy * vy < 0:
                break
            r += 1
        reach[i] = r
    before = [0]
    for i in range(3 * k):
        before.append(before[-1] + merged[rays[i % k]])
    weight = [before[reach[i] + 1] - before[i] for i in range(2 * k)]
    for i in range(k):
        for j in range(k):
            if j > reach[i] and reach[j] < i + k:
                best_pair = weight[i] + weight[j]
    queue = deque()
    pushed = cut = best = 0
    for i in range(k):
        start, end = reach[i] + 1, i + k - 1
        second = 0
        if start <= end:
            cut = max(cut, start)
            while cut <= end and reach[cut] <= end:
                cut += 1
            pushed = max(pushed, start)
            while pushed < cut:
                while queue and weight[queue[-1]] <= weight[pushed]:
                    queue.pop()
                queue.append(pushed)
                pushed += 1
            while queue and queue[0] < start:
                queue.popleft()
            if queue:
                second = weight[queue[0]]
            if cut <= end:
                second = max(second, before[end + 1] - before[cut])
        best = max(best, weight[i] + second)  # viz: beam
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_two_beams(list(zip(data[1::3], data[2::3], data[3::3]))))


from collections import deque

main()
