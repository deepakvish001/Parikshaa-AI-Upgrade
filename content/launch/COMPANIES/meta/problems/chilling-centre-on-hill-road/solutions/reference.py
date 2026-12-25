import sys


def centre_report(a, b, farms):
    # farms is a list of (x, w) in joining order. Return (points, total):
    # the best point after each farm, and the sum of all the daily costs.
    low, high = [], []
    low_cans = low_sum = high_cans = high_sum = 0
    result = []
    total = 0
    for x, w in farms:
        if low and x <= -low[0][0]:
            heapq.heappush(low, (-x, w))  # viz: join
            low_cans += w
            low_sum += x * w
        else:
            heapq.heappush(high, (x, w))  # viz: join2
            high_cans += w
            high_sum += x * w
        need_cans = b * (low_cans + high_cans)
        while (a + b) * low_cans < need_cans:
            y, c = heapq.heappop(high)
            heapq.heappush(low, (-y, c))  # viz: down
            low_cans += c
            low_sum += y * c
            high_cans -= c
            high_sum -= y * c
        while (a + b) * (low_cans - low[0][1]) >= need_cans:
            y, c = heapq.heappop(low)
            heapq.heappush(high, (-y, c))  # viz: up
            low_cans -= c
            low_sum += y * c
            high_cans += c
            high_sum -= y * c
        p = -low[0][0]
        cost = a * (p * low_cans - low_sum) + b * (high_sum - p * high_cans)
        total += cost
        result.append(p)  # viz: report
    return result, total


def main():
    data = sys.stdin.read().split()
    q, a, b = int(data[0]), int(data[1]), int(data[2])
    farms = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(q)]
    points, total = centre_report(a, b, farms)
    print(*points, sep="\n")
    print(total)


import heapq

main()
