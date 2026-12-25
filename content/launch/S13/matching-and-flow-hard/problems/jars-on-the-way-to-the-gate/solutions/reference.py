import sys


def without_jar(parent, jars, chemists, plans):
    # Rooms are 1..n and index 0 of each list is not used. Return one answer for each plan.
    from heapq import heapify, heappush, heappop
    n = len(parent) - 1
    short = [d - s for d, s in zip(chemists, jars)]
    rooms = [1] * (n + 1)
    boss = list(range(n + 1))    # union-find: the top room of each group is its boss
    done = [False] * (n + 1)
    done[0] = True

    def top(v):
        while boss[v] != v:
            boss[v] = boss[boss[v]]
            v = boss[v]
        return v

    heap = [(-short[v], v, 1) for v in range(1, n + 1)]
    heapify(heap)
    lack, size = [0], [0]        # sums over the finished groups, the largest average first
    average = []                 # minus the average, so it only grows
    while heap:
        value, v, k = heappop(heap)
        if boss[v] != v or done[v] or rooms[v] != k:
            continue
        up = top(parent[v])
        if done[up]:
            done[v] = True  # viz: finish
            average.append(value)
            lack.append(lack[-1] + short[v])
            size.append(size[-1] + k)
        else:
            boss[v] = up
            rooms[up] += k
            short[up] += short[v]  # viz: join
            heappush(heap, (-short[up] / rooms[up], up, rooms[up]))
    from bisect import bisect_left
    answer = []
    for t in plans:
        c = bisect_left(average, -t)
        answer.append(lack[c] - t * size[c])
    return answer


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n = data[0]
    parent = [0, 0] + data[2:1 + n]
    jars = [0] + data[1 + n:1 + 2 * n]
    chemists = [0] + data[1 + 2 * n:1 + 3 * n]
    print("\n".join(map(str, without_jar(parent, jars, chemists, data[1 + 3 * n:]))))


main()
