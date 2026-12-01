import sys
from collections import deque


def cheapest_trip(c, k):
    # The litre burnt on the km from t to t + 1 can be bought at any pump t - k + 1 .. t (the tank holds
    # k litres), and at no other pump. So the cheapest trip pays, for every km t, the lowest price in that
    # window. dq keeps pumps whose prices rise from front to back; the front is the cheapest.
    total = 0
    dq = deque()
    for t in range(len(c)):
        while dq and c[dq[-1]] >= c[t]:
            dq.pop()
        dq.append(t)  # viz: push
        if dq[0] <= t - k:
            dq.popleft()  # that pump is more than a full tank behind
        total += c[dq[0]]  # viz: pay
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(v) for v in data[2:2 + n]]
    print(cheapest_trip(c, k))


main()
