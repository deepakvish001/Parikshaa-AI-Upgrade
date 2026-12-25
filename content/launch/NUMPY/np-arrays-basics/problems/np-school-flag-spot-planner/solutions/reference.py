import numpy as np


def flag_spots(start, end, k, loop):
    return np.linspace(start, end, k, endpoint=not loop)


def main():
    for _ in range(int(input())):
        start, end, k, loop = map(int, input().split())
        spots = flag_spots(start, end, k, loop)
        if not isinstance(spots, np.ndarray) or spots.dtype != np.float64 or spots.ndim != 1:
            print("not a 1-D float64 array")
            continue
        print(*["%.4f" % x for x in spots.tolist()])


main()
