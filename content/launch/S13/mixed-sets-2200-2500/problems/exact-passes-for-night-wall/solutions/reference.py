import sys


def least_pay(hours, k, shifts):
    # shifts = [(from, to, pay)]. Return the least pay with exactly k sentries, or -1.
    from heapq import heappop, heappush
    shifts = sorted(shifts)
    m = len(shifts)

    def cheapest(fee):
        # the least (cost with fees, number of sentries), or None when some hour stays empty
        taken = 0  # cost * 2^15 + number, so that one comparison is enough
        heap = [(0, 0)]
        for a, b, pay in shifts:
            price = pay + fee
            if price < 0:
                taken += (price << 15) + 1
                price = 0
            else:
                price = (price << 15) + 1
            while heap and heap[0][1] < a - 1:
                heappop(heap)
            if not heap:
                return None
            cost, end = heap[0]
            if b > end:
                heappush(heap, (cost + price, b))
        while heap and heap[0][1] < hours:
            heappop(heap)
        if not heap:
            return None
        total = heap[0][0] + taken
        return total >> 15, total & 32767

    top = max(pay for _, _, pay in shifts)
    low, high = -top - 1, m * top + 1
    fewest = cheapest(high)
    if fewest is None or fewest[1] > k:
        return -1
    while low < high:
        fee = (low + high) // 2
        cost, used = cheapest(fee)  # viz: fee
        if used <= k:
            high = fee
        else:
            low = fee + 1
    return cheapest(low)[0] - low * k


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    hours, m, k = data[:3]
    print(least_pay(hours, k, list(zip(data[3::3], data[4::3], data[5::3]))))


main()
