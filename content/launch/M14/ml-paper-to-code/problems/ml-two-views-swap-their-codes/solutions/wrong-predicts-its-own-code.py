import sys
import numpy as np


def log_sum(table, axis):
    """The log of the sum of exp(table) along one axis, safe for large and small entries."""
    top = table.max(axis=axis, keepdims=True)
    return top + np.log(np.exp(table - top).sum(axis=axis, keepdims=True))


def codes(scores, eps, rounds):
    photos, centres = scores.shape
    log_q = scores / eps
    for _ in range(rounds):
        log_q = log_q - log_sum(log_q, 0) - np.log(centres)
        log_q = log_q - log_sum(log_q, 1) - np.log(photos)
    return photos * np.exp(log_q)


def scores_and_codes(views, protos, eps, rounds):
    z = views / np.sqrt((views ** 2).sum(axis=2, keepdims=True))
    c = protos / np.sqrt((protos ** 2).sum(axis=1, keepdims=True))
    scores = z @ c.T
    return z, scores, [codes(scores[0], eps, rounds), codes(scores[1], eps, rounds)]


def swapped_loss(views, protos, eps, tau, rounds):
    z, scores, code = scores_and_codes(views, protos, eps, rounds)
    many, photos = len(views), views.shape[1]
    loss, grad = 0.0, np.zeros_like(protos)
    for v in range(many):
        log_p = scores[v] / tau
        log_p = log_p - log_sum(log_p, 1)
        for i in range(2):
            if i == v or v > 1:
                loss -= (code[i] * log_p).sum()
                grad += ((np.exp(log_p) - code[i]) / tau).T @ z[v]
    share = 2 * (many - 1) * photos
    return code[0], loss / share, grad / share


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
