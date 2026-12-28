import sys
import numpy as np


def score_new(policy, lens, state, action, logged, reward, gamma, clip):
    steps = np.arange(lens.max())
    inside = steps < lens[:, None]
    with np.errstate(divide="ignore"):
        ratio = np.log(policy[state, action]) - np.log(logged)
    logs = np.zeros(inside.shape)
    logs[inside] = ratio
    gains = np.zeros(inside.shape)
    gains[inside] = reward
    for t in range(logs.shape[1]):
        logs[:, t] = np.minimum(logs[:, t] + (logs[:, t - 1] if t else 0), np.log(clip))
    top = logs.max(axis=0)
    alive = top > -np.inf
    w = np.exp(logs - np.where(alive, top, 0.0))
    total = np.where(alive, w.sum(axis=0), 1.0)
    square = np.where(alive, (w * w).sum(axis=0), 1.0)
    fade = gamma ** steps
    old = (gains @ fade).mean()
    new = ((w * gains).sum(axis=0) / total * fade)[alive].sum()
    count = np.where(alive, total * total / square, 0.0)
    return old, new, count.min()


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
