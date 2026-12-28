import sys
import numpy as np


def race_loss(rewards, logp, lengths, gamma):
    b, T = rewards.shape
    real = np.arange(T)[None, :] < lengths[:, None]
    points = np.where(np.arange(T)[None, :] == lengths[:, None], 0.0, rewards)
    credit = np.zeros((b, T))
    later = np.zeros(b)
    for t in range(T - 1, -1, -1):
        later = points[:, t] + gamma * later
        credit[:, t] = later
    loss = -(credit * logp * real).sum() / real.sum()
    return loss, credit[:, 0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, T, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        lengths = np.array(data[at:at + b], dtype=np.int64)
        at += b
        cells = np.array(data[at:at + 2 * b * T], dtype=np.float64).reshape(2, b, T)
        at += 2 * b * T
        loss, first = race_loss(cells[0], cells[1], lengths, gamma)
        print("%.8f" % loss)
        print(" ".join("%.8f" % x for x in first))


main()
