import sys
import numpy as np


def fewest_wrong(yes, no):
    every = (np.arange(16)[:, None] >> np.array([3, 2, 1, 0])) & 1
    crossed = (every[:, 0] == every[:, 3]) & (every[:, 1] == every[:, 2]) & (every[:, 0] != every[:, 1])
    tables = every[~crossed]
    wrong = np.where(tables == 1, no, yes).sum(axis=1)
    best = len(wrong) - 1 - int(np.argmin(wrong[::-1]))
    return wrong[best], tables[best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        yes = np.array(data[at:at + 4], dtype=np.int64)
        no = np.array(data[at + 4:at + 8], dtype=np.int64)
        at += 8
        wrong, answers = fewest_wrong(yes, no)
        print(int(wrong), " ".join(str(int(v)) for v in answers))


main()
