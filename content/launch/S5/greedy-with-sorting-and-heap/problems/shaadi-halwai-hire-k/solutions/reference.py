import heapq
import sys


def least_cost(arrive, fee, k, rent):
    # Sort the halwais by arrival day. When halwai i is the last to arrive, the best team is
    # halwai i plus the cheapest of the earlier ones, so keep the k smallest fees seen so far
    # in a max-heap (negated, because heapq is a min-heap) and their sum.
    order = sorted(range(len(arrive)), key=lambda i: arrive[i])
    heap = []
    total = 0
    best = -1
    for i in order:
        a, c = arrive[i], fee[i]
        heapq.heappush(heap, -c)
        total += c  # viz: add
        if len(heap) > k:
            dearest = -heapq.heappop(heap)
            total -= dearest  # viz: drop
        if len(heap) == k:
            cost = rent * a + total
            if best < 0 or cost < best:
                best = cost  # viz: check
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, rent = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        arrive = [0] * n
        fee = [0] * n
        for i in range(n):
            arrive[i] = int(data[pos])
            fee[i] = int(data[pos + 1])
            pos += 2
        out.append(str(least_cost(arrive, fee, k, rent)))
    sys.stdout.write("\n".join(out) + "\n")


main()
