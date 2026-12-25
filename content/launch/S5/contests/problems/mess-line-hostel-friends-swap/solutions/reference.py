import sys


def best_line(n, h, r):
    # h[i] and r[i] are the hostel and roll number of the i-th student. Return the smallest line.
    nxt = [-1] * n
    last = {}
    fronts = []
    for i in range(n):
        if h[i] in last:
            nxt[last[h[i]]] = i
        else:
            fronts.append((r[i], i))
        last[h[i]] = i
    heapq.heapify(fronts)
    line = []
    while fronts:
        roll, i = heapq.heappop(fronts)
        line.append(roll)  # viz: pick
        if nxt[i] >= 0:
            heapq.heappush(fronts, (r[nxt[i]], nxt[i]))
    return line


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*best_line(n, data[1 : n + 1], data[n + 1 : 2 * n + 1]))


import heapq

main()
