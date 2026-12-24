import sys
from collections import deque


class RecentAverage:
    def __init__(self, k):
        self.k = k
        self.times = deque()
        self.total = 0

    def add(self, t):
        times = self.times
        times.append(t)
        self.total += t
        if len(times) > self.k:
            old = times.popleft()
            self.total -= old
        total = self.total
        answer = total // len(times)  # viz: add
        return answer


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    rider = RecentAverage(k)
    for x in data[2:2 + q]:
        print(rider.add(int(x)))


main()
