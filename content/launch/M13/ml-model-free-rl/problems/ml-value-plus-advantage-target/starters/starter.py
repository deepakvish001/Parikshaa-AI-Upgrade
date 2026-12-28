import sys
import numpy as np


def learning_step(now, can, act, points, flag, online_next, target_next, can_next, gamma, kappa):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, A = int(data[at]), int(data[at + 1])
        gamma, kappa = float(data[at + 2]), float(data[at + 3])
        at += 4
        width = 5 * A + 6
        table = np.array(data[at:at + B * width], dtype=np.float64).reshape(B, width)
        at += B * width
        now, can, rest = table[:, :A + 1], table[:, A + 1:2 * A + 1].astype(np.int64), table[:, 2 * A + 1:]
        act, points, flag = rest[:, 0].astype(np.int64), rest[:, 1], rest[:, 2].astype(np.int64)
        online_next, target_next = rest[:, 3:A + 4], rest[:, A + 4:2 * A + 5]
        can_next = rest[:, 2 * A + 5:].astype(np.int64)
        loss, y, grad = learning_step(now, can, act, points, flag, online_next, target_next, can_next, gamma, kappa)
        print("%.6f" % loss)
        for i in range(B):
            print(" ".join("%.6f" % x for x in [y[i], *grad[i]]))


main()
