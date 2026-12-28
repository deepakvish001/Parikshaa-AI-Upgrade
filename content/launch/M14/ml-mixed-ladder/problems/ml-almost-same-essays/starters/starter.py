import sys
import numpy as np


def copied_essays(essays, num, den, common):
    return 0, 0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, num, den, common = [int(v) for v in data[at:at + 4]]
        at += 4
        essays = []
        for _ in range(n):
            size = int(data[at])
            essays.append(data[at + 1:at + 1 + size])
            at += 1 + size
        print(*copied_essays(essays, num, den, common))


main()
