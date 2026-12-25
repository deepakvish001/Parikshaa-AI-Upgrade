import sys
import heapq


def repair(row, one):
    heap = []
    tops = []
    for x, k in zip(row, one):
        heapq.heappush(heap, (-x, 2 * k))
        while k > 0:
            top, many = heapq.heappop(heap)
            if many > k:
                heapq.heappush(heap, (top, many - k))
            k -= min(many, k)
        tops.append(-heap[0][0])
    for j in range(len(tops) - 2, -1, -1):
        tops[j] = min(tops[j], tops[j + 1])
    return tops


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    r, c = data[:2]
    rows = [data[k:k + c] for k in range(2, 2 + 2 * r * c, c)]
    a, w = rows[:r], rows[r:]
    now = [repair(x, y) for x, y in zip(a, w)]
    down = [repair(x, y) for x, y in zip(zip(*now), zip(*w))]
    print(sum(w[i][j] * abs(a[i][j] - down[j][i]) for i in range(r) for j in range(c)))


main()
