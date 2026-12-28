import sys
import numpy as np


def best_tree(score):
    return 0, [0] * (score.shape[0] - 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = np.array(data[at:at + (n + 1) ** 2], dtype=np.int64).reshape(n + 1, n + 1)
        at += (n + 1) ** 2
        total, heads = best_tree(score)
        print(int(total))
        print(" ".join(str(int(h)) for h in heads))


main()
