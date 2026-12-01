import sys
from collections import deque


def arc_max(b, k):
    # best[s] = the brightest diya in the arc s, s + 1, ..., s + k - 1, going round the circle.
    # Walk the circle "twice": virtual index i stands for diya i % n. dq keeps virtual indices whose
    # brightness falls from front to back, so the front is the brightest in the window.
    n = len(b)
    best = [0] * n
    dq = deque()
    for i in range(n + k - 1):
        while dq and b[dq[-1] % n] <= b[i % n]:
            dq.pop()
        dq.append(i)  # viz: push
        if dq[0] <= i - k:
            dq.popleft()  # that diya is no longer in the arc
        if i >= k - 1:
            best[i - k + 1] = b[dq[0] % n]  # viz: arc
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    b = [int(v) for v in data[2:2 + n]]
    sys.stdout.write(" ".join(map(str, arc_max(b, k))) + "\n")


main()
