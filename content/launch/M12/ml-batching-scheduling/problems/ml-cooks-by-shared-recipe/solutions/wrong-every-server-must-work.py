import sys
import numpy as np
from bisect import bisect_right


def least_time(requests, speeds):
    rows = sorted(requests)
    n = len(rows)
    size = [len(r) for r in rows]
    fresh = np.array(size, dtype=np.int64)
    for i in range(1, n):
        same = 0
        for x, y in zip(rows[i - 1], rows[i]):
            if x != y:
                break
            same += 1
        fresh[i] -= same
    total = np.cumsum(fresh).tolist()

    def enough(time):
        i = 0
        for v in speeds:
            room = time * v
            if size[i] <= room:
                i = bisect_right(total, room - size[i] + total[i], i)
                if i == n:
                    return True
            else:
                return False
        return False

    low, high = 0.0, total[-1] / max(speeds)
    for _ in range(60):
        mid = (low + high) / 2
        if enough(mid):
            high = mid
        else:
            low = mid
    return high


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64).tolist()
    at = 1
    for _ in range(data[0]):
        n, s = data[at], data[at + 1]
        at += 2
        speeds = data[at:at + s]
        at += s
        requests = []
        for _ in range(n):
            size = data[at]
            requests.append(data[at + 1:at + 1 + size])
            at += 1 + size
        print("%.6f" % least_time(requests, speeds))


main()
