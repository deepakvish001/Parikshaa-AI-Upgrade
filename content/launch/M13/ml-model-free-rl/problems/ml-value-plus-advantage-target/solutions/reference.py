import sys
import numpy as np


def learning_step(now, can, act, points, flag, online_next, target_next, can_next, gamma, kappa):
    B = len(act)
    rows = np.arange(B)

    def scores(out, mask):
        adv = out[:, 1:]
        free = np.maximum(mask.sum(axis=1, keepdims=True), 1)
        return out[:, :1] + adv - (adv * mask).sum(axis=1, keepdims=True) / free

    q = scores(now, can)[rows, act]
    choice = np.where(can_next == 1, scores(online_next, can_next), -np.inf)
    b = choice.argmax(axis=1)
    later = scores(target_next, can_next)[rows, b]
    y = points + gamma * np.where(flag == 1, 0.0, later)
    d = q - y
    size = np.abs(d)
    loss = np.where(size <= kappa, d * d / 2, kappa * (size - kappa / 2)).mean()
    slope = np.clip(d, -kappa, kappa) / B
    grad = np.zeros(now.shape)
    grad[:, 0] = slope
    grad[:, 1:] = -(slope / can.sum(axis=1))[:, None] * can
    grad[rows, 1 + act] += slope
    return loss, y, grad + 0.0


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
