import numpy as np


def flag_spots(start, end, k, loop):
    step = (end - start) / (k if loop else k - 1)
    stop = end if loop else end + step
    return np.arange(start, stop, step, dtype=np.float64)


def main():
    for _ in range(int(input())):
        start, end, k, loop = map(int, input().split())
        spots = flag_spots(start, end, k, loop)
        if not isinstance(spots, np.ndarray) or spots.dtype != np.float64 or spots.ndim != 1:
            print("not a 1-D float64 array")
            continue
        print(*["%.4f" % x for x in spots.tolist()])


main()
