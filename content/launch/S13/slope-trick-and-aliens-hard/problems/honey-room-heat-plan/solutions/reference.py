import sys
import heapq


def heat_plan(n, best, weight, change):
    # Return the list of n temperatures with the smallest total loss.
    amount = [2 * w for w in weight]  # slope still held by the bend point of each batch
    cold, hot = [], []  # the same bend points, coldest first and hottest first

    def cut(heap, much, place):
        # take `much` slope from the outer end; return the place of the last cut
        while much > 0:
            code = heap[0]
            i = code & 65535
            part = min(much, amount[i])
            if part:
                amount[i] -= part
                much -= part
                place = code >> 16
            if amount[i] == 0:
                heapq.heappop(heap)
        return place

    least, most = [0] * n, [0] * n
    left = right = 0  # slopes at the far left and the far right
    for i in range(n):
        heapq.heappush(cold, best[i] * 65536 + i)
        heapq.heappush(hot, -best[i] * 65536 + i)
        limit = change[i] if i < n - 1 else 0
        left -= weight[i]
        right += weight[i]
        least[i] = cut(cold, -limit - left, 1)
        most[i] = -cut(hot, right - limit, -(10**6))  # viz: batch
        left, right = max(left, -limit), min(right, limit)
    plan = [0] * n
    x = least[n - 1]
    for i in range(n - 1, -1, -1):
        x = min(max(x, least[i]), most[i])
        plan[i] = x
    return plan


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    best, weight, change = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]
    plan = heat_plan(n, best, weight, change)
    loss = sum(abs(plan[i] - best[i]) * weight[i] for i in range(n))
    loss += sum(abs(plan[i + 1] - plan[i]) * change[i] for i in range(n - 1))
    print(loss)
    print(*plan)


main()
