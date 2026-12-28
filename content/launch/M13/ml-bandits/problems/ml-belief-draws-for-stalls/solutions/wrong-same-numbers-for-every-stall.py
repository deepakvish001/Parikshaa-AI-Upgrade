import sys
import numpy as np


def play_by_belief(a, b, win, u):
    a, b = a.copy(), b.copy()
    rounds, k = win.shape
    picks = np.zeros(rounds, dtype=np.int64)
    draws = np.zeros(k)
    at = 0
    for t in range(rounds):
        for i in range(k):
            size = int(a[i] + b[i]) - 1
            place = int(a[i]) - 1
            draws[i] = np.partition(u[at:at + size], place)[place]
        at += int(a.sum() + b.sum()) - k
        i = int(np.argmax(draws))
        picks[t] = i
        a[i] += win[t, i]
        b[i] += 1 - win[t, i]
    return picks, a / (a + b)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, rounds = int(data[at]), int(data[at + 1])
        at += 2
        a = np.array(data[at:at + k], dtype=np.int64)
        at += k
        b = np.array(data[at:at + k], dtype=np.int64)
        at += k
        win = np.array(data[at:at + rounds * k], dtype=np.int64).reshape(rounds, k)
        at += rounds * k
        need = int(a.sum() + b.sum() - k) * rounds + rounds * (rounds - 1) // 2
        u = np.array(data[at:at + need], dtype=np.float64)
        at += need
        picks, belief = play_by_belief(a, b, win, u)
        print(" ".join(str(int(p) + 1) for p in picks))
        print(" ".join("%.6f" % x for x in belief))


main()
