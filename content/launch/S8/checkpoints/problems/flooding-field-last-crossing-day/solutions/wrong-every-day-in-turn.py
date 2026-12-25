import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, w = data[:3]
    t = data[3:]
    for day in sorted(set(t)):
        best = [10**9] * (r * c)
        heap = []
        for i in range(r):
            cell = i * c
            best[cell] = 1 if t[cell] <= day else 0
            heapq.heappush(heap, (best[cell], cell))
        crossed = False
        while heap:
            cost, cell = heapq.heappop(heap)
            if cost > best[cell]:
                continue
            if cell % c == c - 1 and cost <= w:
                crossed = True
                break
            i, j = divmod(cell, c)
            for a, b in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                if 0 <= a < r and 0 <= b < c:
                    near = a * c + b
                    value = cost + (t[near] <= day)
                    if value < best[near]:
                        best[near] = value
                        heapq.heappush(heap, (value, near))
        if not crossed:
            print(day - 1)
            return
    print(-1)


import heapq

main()
