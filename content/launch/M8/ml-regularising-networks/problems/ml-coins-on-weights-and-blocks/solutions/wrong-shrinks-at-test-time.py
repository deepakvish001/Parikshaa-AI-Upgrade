import sys
import numpy as np


def run_blocks(x, weights, biases, last_keep, wire_keep, block_draws, wire_draws, training):
    h = x.astype(np.float64)
    blocks = len(weights)
    for l in range(1, blocks + 1):
        w = weights[l - 1]
        gate = np.full((len(h), 1), 1 - l / blocks * (1 - last_keep))
        if training:
            w = np.where(wire_draws[l - 1] < wire_keep, w, 0.0) / wire_keep
            p = 1 - l / blocks * (1 - last_keep)
            gate = (block_draws[l - 1] < p)[:, None] / p
        h = h + gate * np.maximum(0.0, h @ w + biases[l - 1])
    return h


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, blocks = int(data[at]), int(data[at + 1]), int(data[at + 2])
        mode, last_keep, wire_keep = data[at + 3], float(data[at + 4]), float(data[at + 5])
        at += 6
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        size = 2 * d * d + d + n
        rest = np.array(data[at:at + blocks * size], dtype=np.float64).reshape(blocks, size)
        at += blocks * size
        weights = rest[:, :d * d].reshape(blocks, d, d)
        biases = rest[:, d * d:d * d + d]
        block_draws = rest[:, d * d + d:d * d + d + n]
        wire_draws = rest[:, d * d + d + n:].reshape(blocks, d, d)
        out = run_blocks(x, weights, biases, last_keep, wire_keep, block_draws, wire_draws, mode == "train")
        for row in out:
            print(" ".join("%.8f" % v for v in row))


main()
