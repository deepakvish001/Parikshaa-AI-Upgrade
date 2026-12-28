import sys
import numpy as np


def first_depots(stalls, k, u):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        at += 3
        stalls = data[at:at + n * d].reshape(n, d)
        at += n * d
        chosen, left = first_depots(stalls, k, data[at:at + k])
        at += k
        print(*[int(i) for i in chosen])
        print(int(left))


main()
