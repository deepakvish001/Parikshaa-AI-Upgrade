import sys
import numpy as np


def worth_now(rewards, ends, gamma):
    out = np.zeros_like(rewards)
    later = 0.0
    for i in range(len(rewards) - 1, -1, -1):
        if ends[i] == 1:
            later = 0.0
        later = rewards[i] + gamma * later
        out[i] = later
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
