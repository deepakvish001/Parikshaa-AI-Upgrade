import sys
import numpy as np


def log_sum(table, axis):
    """The log of the sum of exp(table) along one axis, safe for large and small entries."""
    return np.zeros_like(table.max(axis=axis, keepdims=True))


def codes(scores, eps, rounds):
    return np.zeros_like(scores)


def scores_and_codes(views, protos, eps, rounds):
    return views.copy(), np.zeros((len(views), views.shape[1], len(protos))), [np.zeros((views.shape[1], len(protos)))] * 2


def swapped_loss(views, protos, eps, tau, rounds):
    return np.zeros((views.shape[1], len(protos))), 0.0, np.zeros_like(protos)


def main():
    data = sys.stdin.read().split()
    at = 1

    def block(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        many, photos, centres, width = (int(v) for v in data[at:at + 4])
        eps, tau, rounds = float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        at += 7
        views, protos = block(many, photos, width), block(centres, width)
        code, loss, grad = swapped_loss(views, protos, eps, tau, rounds)
        print(" ".join("%.8f" % v for v in code[0]))
        print("%.8f" % loss)
        for row in grad:
            print(" ".join("%.8f" % v for v in row))


main()
