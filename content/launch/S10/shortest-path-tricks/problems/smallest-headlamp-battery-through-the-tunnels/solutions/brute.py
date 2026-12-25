import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit, k = data[:4]
    rooms = set(data[4:4 + k])
    near = [[] for _ in range(n + 1)]
    for i in range(4 + k, 4 + k + 3 * m, 3):
        u, v, w = data[i:i + 3]
        near[u].append((v, w))
        near[v].append((u, w))

    def reaches(battery):
        heap = [(0, -battery, 1)]
        most = [-1] * (n + 1)
        while heap:
            d, left, x = heapq.heappop(heap)
            left = -left
            if x == n:
                return True
            if left <= most[x]:
                continue
            most[x] = left
            for y, w in near[x]:
                if w <= left and d + w <= limit:
                    heapq.heappush(heap, (d + w, -(battery if y in rooms else left - w), y))
        return False

    low, high = 0, limit + 1
    while low < high:
        middle = (low + high) // 2
        if reaches(middle):
            high = middle
        else:
            low = middle + 1
    print(low if low <= limit else -1)


import heapq
main()
