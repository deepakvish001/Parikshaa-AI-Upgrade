import sys
import numpy as np


def when_marks_lie(logw, proxy, true, first, top):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, top = int(data[at]), float(data[at + 1])
        at += 2
        parts, first, total = ([], [], []), [], 0
        for _ in range(M):
            n = int(data[at])
            at += 1
            for part in parts:
                part += data[at:at + n]
                at += n
            first.append(total)
            total += n
        logw, proxy, true = (np.array(part, dtype=np.float64) for part in parts)
        result = when_marks_lie(logw, proxy, true, np.array(first), top)
        print("%.6f %.6f %.6f" % tuple(round(float(x), 6) + 0.0 for x in result))


main()
