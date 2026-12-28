import sys
import numpy as np


def enough_trees(v, r, trees, goal):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    v, r, trees, goal = data[1:1 + 4 * int(data[0])].reshape(-1, 4).T.copy()
    now, floor, need = enough_trees(v, r, trees, goal)
    print("\n".join("%.6f %.6f %d" % row for row in zip(now.tolist(), floor.tolist(), need.tolist())))


main()
