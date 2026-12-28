import sys
import numpy as np

START, END = 0, 4
MARK = {"system": 1, "customer": 2, "agent": 3}


def talk_row(turns, default, open_answer):
    # TODO: your code here
    return np.array([START])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, open_answer, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        default = np.array(data[at:at + k], dtype=np.int64)
        at += k
        turns = []
        for _ in range(m):
            role, k = data[at], int(data[at + 1])
            at += 2
            turns.append((role, np.array(data[at:at + k], dtype=np.int64)))
            at += k
        print(" ".join(str(int(x)) for x in talk_row(turns, default, open_answer)))


main()
