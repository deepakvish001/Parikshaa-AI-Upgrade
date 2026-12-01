import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, w = int(data[0]), int(data[1])
    # collections.deque is the queue: append adds at the back, q[0] is the oldest call,
    # popleft removes it in O(1). The new call goes in first, so q is never empty below.
    q = deque()
    for i in range(n):
        t = int(data[2 + i])
        q.append(t)                                                            # viz: arrive
        low = t - w + 1
        while q[0] < low:
            q.popleft()                                                        # viz: expire
        out.append(str(len(q)))                                                # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
