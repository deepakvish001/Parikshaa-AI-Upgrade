import sys
import numpy as np


def worth_now(rewards, ends, gamma):
    n = len(rewards)
    weight = gamma ** np.arange(n)
    after = np.append(np.cumsum((rewards * weight)[::-1])[::-1], 0.0)
    out = np.zeros(n)
    stop = n
    for i in range(n - 1, -1, -1):
        if ends[i] == 1:
            stop = i + 1
        out[i] = (after[i] - after[stop]) / weight[i]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, gamma = int(data[at]), float(data[at + 1])
        at += 2
        rewards = np.array(data[at:at + n], dtype=np.int64)
        at += n
        ends = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print(" ".join("%.6f" % x for x in worth_now(rewards, ends, gamma)))


main()
