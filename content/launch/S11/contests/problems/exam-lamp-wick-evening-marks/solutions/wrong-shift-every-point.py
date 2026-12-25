import sys
import heapq


# t, w, lo, hi are indexed from 0; lo[i] and hi[i] limit x[i] - x[i-1] (index 0 is not used).
def wick_plan(n, t, w, lo, hi):
    left, right = [], []
    shift_left = shift_right = cost = 0
    anchor = [0] * n
    for i in range(n):
        if i:
            left = [(key - lo[i], weight) for key, weight in left]
            right = [(key + hi[i], weight) for key, weight in right]
        heapq.heappush(left, (-(t[i] - shift_left), w[i]))
        heapq.heappush(right, (t[i] - shift_right, w[i]))
        while True:
            a = -left[0][0] + shift_left
            b = right[0][0] + shift_right
            if a <= b:
                break
            m = min(left[0][1], right[0][1])
            cost += m * (a - b)
            for heap in (left, right):
                key, weight = heapq.heappop(heap)
                if weight > m:
                    heapq.heappush(heap, (key, weight - m))
            heapq.heappush(left, (-(b - shift_left), m))
            heapq.heappush(right, (a - shift_right, m))
        anchor[i] = -left[0][0] + shift_left  # viz: eve
    marks = [0] * n
    marks[n - 1] = anchor[n - 1]
    for i in range(n - 2, -1, -1):
        marks[i] = min(max(anchor[i], marks[i + 1] - hi[i + 1]), marks[i + 1] - lo[i + 1])  # viz: back
    return cost, marks


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = [data[1]] + data[3::4]
    w = [data[2]] + data[4::4]
    lo = [0] + data[5::4]
    hi = [0] + data[6::4]
    cost, marks = wick_plan(n, t, w, lo, hi)
    print(cost)
    print(*marks)


main()
