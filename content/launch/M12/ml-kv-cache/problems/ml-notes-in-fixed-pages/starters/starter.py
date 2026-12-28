import sys
import numpy as np


def run_pool(P, B, kind, who, arg):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        P, B, e = (int(x) for x in data[at:at + 3])
        at += 3
        rows = data[at:at + 3 * e].reshape(e, 3)
        at += 3 * e
        used, waste, refused = run_pool(P, B, rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy())
        print(" ".join(str(int(x)) for x in used))
        print(" ".join(str(int(x)) for x in waste))
        print(int(refused))


main()
