import sys
import numpy as np


def first_depots(stalls, k, u):
    n = len(stalls)
    chosen = [int(u[0]) * n // 10000]
    w = ((stalls - stalls[chosen[0]]) ** 2).sum(axis=1)
    for j in range(1, k):
        run = np.cumsum(np.sqrt(w))
        total = run[-1]
        if total == 0:
            free = np.ones(n, dtype=bool)
            free[chosen] = False
            i = int(np.argmax(free))
        else:
            i = int(np.searchsorted(run * 10000, u[j] * total, side="right"))
        chosen.append(i)
        w = np.minimum(w, ((stalls - stalls[i]) ** 2).sum(axis=1))
    return chosen, int(w.sum())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        at += 3
        stalls = data[at:at + n * d].reshape(n, d)
        at += n * d
        chosen, left = first_depots(stalls, k, data[at:at + k])
        at += k
        print(*[int(i) for i in chosen])
        print(int(left))


main()
