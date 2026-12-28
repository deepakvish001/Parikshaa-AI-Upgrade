import sys
import numpy as np


def turning_life(lengths, sizes, lr, decay, steps):
    p = lr * decay
    keep = (1.0 - p) ** 2
    push = (lr * sizes) ** 2
    square = lengths * lengths
    done = 0
    while done < steps:
        new = ((1.0 - p) * np.sqrt(square) - lr * sizes / np.sqrt(square)) ** 2 + 1e-30
        done += 1
        still = done % 16 == 0 and np.all(np.abs(new - square) <= 1e-14 * square)
        square = new
        if still:
            break
    lost = np.sqrt(p * (2.0 - p))
    settled = np.sqrt(lr * sizes / lost)
    turn = np.degrees(np.arctan2(lost, 1.0 - p))
    return np.sqrt(square), lr / square, settled, turn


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
