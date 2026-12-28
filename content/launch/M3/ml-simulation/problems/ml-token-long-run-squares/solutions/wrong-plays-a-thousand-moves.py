import sys
import numpy as np


def long_run(counts, goal):
    n = len(counts)
    chance = counts / counts.sum(axis=1, keepdims=True)
    balance = chance.T - np.eye(n)
    balance[-1] = 1.0
    right = np.zeros(n)
    right[-1] = 1.0
    shares = np.eye(n)[0]
    for _ in range(1000):
        shares = shares @ chance
    rest = np.delete(np.arange(n), goal)
    steps = np.zeros(n)
    steps[rest] = np.linalg.solve(np.eye(n - 1) - chance[np.ix_(rest, rest)], np.ones(n - 1))
    return shares, steps, 1.0 + chance[goal] @ steps


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, goal = int(data[at]), int(data[at + 1])
        at += 2
        counts = data[at:at + n * n].reshape(n, n)
        at += n * n
        shares, steps, back = long_run(counts, goal)
        print(" ".join("%.9f" % x for x in shares))
        print(" ".join("%.9f" % x for x in steps))
        print("%.9f" % back)


main()
