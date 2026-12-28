import sys
import numpy as np


def score_new(policy, lens, state, action, logged, reward, gamma, clip):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        E, S, A = [int(x) for x in data[at:at + 3]]
        gamma, clip = float(data[at + 3]), float(data[at + 4])
        at += 5
        policy = np.array(data[at:at + S * A], dtype=np.float64).reshape(S, A)
        at += S * A
        lens = np.array(data[at:at + E], dtype=np.int64)
        at += E
        n = int(lens.sum())
        state = np.array(data[at:at + n], dtype=np.int64)
        action = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        logged = np.array(data[at + 2 * n:at + 3 * n], dtype=np.float64)
        reward = np.array(data[at + 3 * n:at + 4 * n], dtype=np.float64)
        at += 4 * n
        print("%.6f %.6f %.6f" % tuple(score_new(policy, lens, state, action, logged, reward, gamma, clip)))


main()
