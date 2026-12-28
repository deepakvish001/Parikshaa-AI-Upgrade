import sys
import numpy as np


def fewest_wrong(yes, no):
    # return the number of wrong days and the four answers
    return 0, [0, 0, 0, 0]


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
