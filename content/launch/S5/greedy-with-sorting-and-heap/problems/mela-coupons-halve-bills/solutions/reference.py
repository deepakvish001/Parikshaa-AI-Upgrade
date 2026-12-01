import heapq
import sys


def least_total(prices, k):
    # Each coupon halves one bill (rounding down), and coupons may stack on the same bill.
    # Greedy: the next coupon always goes on the biggest bill right now, because it saves the most.
    # heapq is a min-heap, so we store the bills negated.
    heap = [-x for x in prices]
    heapq.heapify(heap)
    for _ in range(k):
        big = -heapq.heappop(heap)  # viz: pick
        if big == 0:
            heapq.heappush(heap, 0)
            break
        half = big // 2
        heapq.heappush(heap, -half)  # viz: halve
    return -sum(heap)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        prices = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(least_total(prices, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
