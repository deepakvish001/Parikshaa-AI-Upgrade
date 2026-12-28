import sys
import numpy as np


def label_log_chance(logp, label):
    T = logp.shape[0]
    places = np.zeros(2 * len(label) + 1, dtype=np.int64)
    places[1::2] = label
    now = np.full(len(places), -np.inf)
    now[:2] = logp[0, places[:2]]
    skip = (places[2:] != 0) & (places[2:] != places[:-2])
    for t in range(1, T):
        new = now.copy()
        new[1:] = np.logaddexp(new[1:], now[:-1])
        new[2:] = np.logaddexp(new[2:], np.where(skip, now[:-2], -np.inf))
        now = np.log(np.exp(new) * np.exp(logp[t, places]))
    if len(places) == 1:
        return float(now[0])
    return float(np.logaddexp(now[-1], now[-2]))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, L = (int(x) for x in data[at:at + 3])
        at += 3
        label = np.array(data[at:at + L], dtype=np.int64)
        at += L
        logp = np.array(data[at:at + T * K], dtype=np.float64).reshape(T, K)
        at += T * K
        answer = float(label_log_chance(logp, label))
        print("impossible" if answer == -np.inf else "%.6f" % answer)


main()
