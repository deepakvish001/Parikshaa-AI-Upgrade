import sys
import heapq
import math


def trim_plot(k, x, y):
    # Stone i + 1 is at (x[i], y[i]). Return (last stone removed, saplings).
    n = len(x)
    before = [(i - 1) % n for i in range(n)]
    after = [(i + 1) % n for i in range(n)]
    alive = [True] * n

    def ear(i):
        a, c = before[i], after[i]
        return abs((x[i] - x[a]) * (y[c] - y[a]) - (y[i] - y[a]) * (x[c] - x[a]))

    size = [ear(i) for i in range(n)]
    queue = [(size[i], -i) for i in range(n)]
    heapq.heapify(queue)
    last = 0
    done = 0
    while done < k:
        area, i = heapq.heappop(queue)
        i = abs(i)
        if not alive[i] or area != size[i]:
            continue
        alive[i] = False
        last = i + 1
        done += 1
        a, c = before[i], after[i]
        after[a] = c
        before[c] = a
        for j in (a, c):
            size[j] = ear(j)  # viz: cut
            heapq.heappush(queue, (size[j], -j))
    twice = 0
    edge = 0
    for i in range(n):
        if alive[i]:
            j = after[i]
            twice += x[i] * y[j] - y[i] * x[j]
            edge += math.gcd(x[j] - x[i], y[j] - y[i])
    return last, (abs(twice) - edge) // 2 + 1


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(*trim_plot(d[1], d[2::2], d[3::2]))


main()
