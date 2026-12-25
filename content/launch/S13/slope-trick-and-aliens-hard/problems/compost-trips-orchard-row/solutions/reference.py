import sys
from heapq import heapify, heappop, heappush


def level_losses(n, a, w, h):
    # What the total gain loses each time one segment is given up, at height h.
    run = []
    for i in range(n):
        v = w[i] if a[i] >= h else -w[i]
        if run and (run[-1] > 0) == (v > 0):
            run[-1] += v
        elif run or v > 0:
            run.append(v)
    if run[-1] < 0:
        run.pop()
    m = len(run)
    left = list(range(-1, m - 1))
    right = list(range(1, m + 1))
    alive = [True] * m
    heap = [abs(run[i]) * m + i for i in range(m)]
    heapify(heap)
    losses = []
    while len(losses) < (m + 1) // 2:
        size, i = divmod(heappop(heap), m)
        if not alive[i] or abs(run[i]) != size:
            continue
        losses.append(size)
        x, y = left[i], right[i]
        if x < 0 or y >= m:
            # an end run: it goes away together with the gap next to it
            alive[i] = False
            if y < m:
                alive[y] = False
                left[right[y]] = -1
            elif x >= 0:
                alive[x] = False
                right[left[x]] = m
            continue
        run[i] += run[x] + run[y]
        alive[x] = alive[y] = False
        left[i], right[i] = left[x], right[y]
        if left[i] >= 0:
            right[left[i]] = i
        if right[i] < m:
            left[right[i]] = i
        heappush(heap, abs(run[i]) * m + i)
    return losses


def least_losses(n, a, w, q, trips):
    # Return the least loss for every number in trips.
    gains = []
    for h in range(1, max(a) + 1):
        gains += level_losses(n, a, w, h)  # viz: level
    gains.sort(reverse=True)
    loss = [sum(a[i] * w[i] for i in range(n))]
    for g in gains:
        loss.append(loss[-1] - g)
    return [loss[min(k, len(gains))] for k in trips]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    w = data[2 + n:2 + 2 * n]
    trips = data[2 + 2 * n:2 + 2 * n + q]
    print(*least_losses(n, a, w, q, trips), sep="\n")


main()
