import sys
import numpy as np


def turn_knobs(maps, W1, b1, W2, b2):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        N, C, H, W, r = (int(v) for v in take(5))
        maps, W1, b1 = take(N, C, H, W), take(r, C), take(r)
        W2, b2 = take(C, r), take(C)
        new, shut = turn_knobs(maps, W1, b1, W2, b2)
        for n in range(N):
            print("%.8f" % shut[n])
            for row in new[n].reshape(C * H, W).tolist():
                print(" ".join("%.8f" % v for v in row))


main()
