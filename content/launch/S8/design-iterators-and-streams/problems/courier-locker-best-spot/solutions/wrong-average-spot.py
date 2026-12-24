import sys
import heapq


class LockerPlanner:
    def __init__(self):
        self.low = []  # negated values
        self.high = []
        self.low_sum = 0
        self.high_sum = 0

    def add(self, x):
        low, high = self.low, self.high
        if low and x > -low[0]:
            heapq.heappush(high, x)
            self.high_sum += x
        else:
            heapq.heappush(low, -x)
            self.low_sum += x
        if len(low) > len(high) + 1:
            v = -heapq.heappop(low)
            heapq.heappush(high, v)
            self.low_sum -= v
            self.high_sum += v
        elif len(high) > len(low):
            v = heapq.heappop(high)
            heapq.heappush(low, -v)
            self.high_sum -= v
            self.low_sum += v
        spot = (self.low_sum + self.high_sum) // (len(low) + len(high))
        total = spot * len(low) - self.low_sum + self.high_sum - spot * len(high)
        answer = (spot, total)  # viz: add
        return answer


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    planner = LockerPlanner()
    for x in data[1:1 + q]:
        print(*planner.add(int(x)))


main()
