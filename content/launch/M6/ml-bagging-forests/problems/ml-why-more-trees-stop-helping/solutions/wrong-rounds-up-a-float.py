import sys
import numpy as np


def enough_trees(v, r, trees, goal):
    fixed = r * v
    shrinks = (100 - r) * v
    now = (fixed + shrinks / trees) / 100
    floor = fixed / 100
    room = 100 * goal - fixed
    need = np.full(len(v), -1, dtype=np.int64)
    can = room > 0
    rho = r[can] / 100
    need[can] = np.maximum(1, np.ceil((1 - rho) * v[can] / (goal[can] - rho * v[can])))
    need[v <= goal] = 1
    return now, floor, need


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    v, r, trees, goal = data[1:1 + 4 * int(data[0])].reshape(-1, 4).T.copy()
    now, floor, need = enough_trees(v, r, trees, goal)
    print("\n".join("%.6f %.6f %d" % row for row in zip(now.tolist(), floor.tolist(), need.tolist())))


main()
