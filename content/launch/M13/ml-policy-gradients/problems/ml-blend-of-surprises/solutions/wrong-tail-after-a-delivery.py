import sys
import numpy as np


def blend(rewards, values, tail, done, cut, boot, gamma, lam):
    T, N = rewards.shape
    home = done == 1
    bell = (cut == 1) & ~home
    follows = np.vstack((values[1:], tail[None, :]))
    follows = np.where(bell, boot, follows)
    follows = np.where(home, 0.0, follows)
    follows[-1] = np.where(bell[-1], boot[-1], tail)
    surprise = rewards + gamma * follows - values
    flows = np.where(home | bell, 0.0, gamma * lam)
    praise = np.zeros((T, N))
    later = np.zeros(N)
    for t in range(T - 1, -1, -1):
        later = surprise[t] + flows[t] * later
        praise[t] = later
    return praise, (praise + values).mean(axis=0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, N = int(data[at]), int(data[at + 1])
        gamma, lam = float(data[at + 2]), float(data[at + 3])
        at += 4
        size = (2 * T + 1) * N
        cells = np.array(data[at:at + size], dtype=np.float64).reshape(2 * T + 1, N)
        at += size
        m = int(data[at])
        at += 1
        done = np.zeros((T, N), dtype=np.int64)
        cut = np.zeros((T, N), dtype=np.int64)
        boot = np.zeros((T, N))
        for _ in range(m):
            t, i, kind = int(data[at]), int(data[at + 1]), int(data[at + 2])
            done[t, i] = kind & 1
            cut[t, i] = kind >> 1
            boot[t, i] = float(data[at + 3])
            at += 4
        praise, means = blend(cells[:T], cells[T:2 * T], cells[2 * T], done, cut, boot, gamma, lam)
        for row in praise:
            print(" ".join("%.7f" % x for x in row))
        print(" ".join("%.7f" % x for x in means))


main()
