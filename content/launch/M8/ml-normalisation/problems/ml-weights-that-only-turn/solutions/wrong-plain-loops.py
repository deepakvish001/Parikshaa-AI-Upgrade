import sys
import numpy as np


def turning_life(lengths, sizes, lr, decay, steps):
    p = lr * decay
    keep = (1 - p) ** 2
    lost = (p * (2 - p)) ** 0.5
    length, rate, settled = [], [], []
    for first, size in zip(lengths.tolist(), sizes.tolist()):
        push = (lr * size) ** 2
        square = first * first
        done = 0
        while done < steps:
            new = keep * square + push / square
            done += 1
            if abs(new - square) <= 1e-14 * square:
                square = new
                break
            square = new
        length.append(square ** 0.5)
        rate.append(lr / square)
        settled.append((lr * size / lost) ** 0.5)
    return length, rate, settled, np.degrees(np.arctan2(lost, 1 - p))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, lr, decay, steps = int(data[at]), float(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        lengths = np.array(data[at:at + m], dtype=np.float64)
        at += m
        sizes = np.array(data[at:at + m], dtype=np.float64)
        at += m
        length, rate, settled, turn = turning_life(lengths, sizes, lr, decay, steps)
        out.append("%.9f" % turn)
        for row in zip(length, rate, settled):
            out.append("%.9f %.9f %.9f" % row)
    print("\n".join(out))


main()
