import sys
import numpy as np


def replay(a, start, settings, T):
    """The losses of all settings at once: a table of shape (k, T)."""
    rate, momentum = settings[:, :1], settings[:, 1:]
    w = np.tile(start, (len(settings), 1))
    v = np.zeros_like(w)
    out = np.empty((len(settings), T))
    for s in range(T):
        out[:, s] = 0.5 * (a * w * w).sum(axis=1)
        v = momentum * v + a * w
        w = w - rate * v
    return out


def distances(logs, plays):
    """Entry (r, c): how far run r is from setting c."""
    x = np.log(np.maximum(logs, 1e-12))
    y = np.log(np.maximum(plays, 1e-12))
    return ((x[:, None, :] - y[None, :, :]) ** 2).sum(axis=2)


def match_runs(dist):
    k = len(dist)
    free = list(range(k))
    pick = []
    for r in range(k):
        best = free[0]
        for c in free:
            if dist[r, c] < dist[r, best]:
                best = c
        pick.append(best)
        free.remove(best)
    return pick


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, d, T = [int(x) for x in data[at:at + 3]]
        at += 3
        a = np.array(data[at:at + d], dtype=np.float64)
        at += d
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        settings = np.array(data[at:at + 2 * k], dtype=np.float64).reshape(k, 2)
        at += 2 * k
        logs = np.array(data[at:at + k * T], dtype=np.float64).reshape(k, T)
        at += k * T
        dist = distances(logs, replay(a, start, settings, T))
        pick = [int(c) for c in match_runs(dist.copy())]
        print(*pick)
        print("%.8f" % sum(dist[r, c] for r, c in enumerate(pick)))


main()
