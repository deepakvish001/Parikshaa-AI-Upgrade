import math
import sys
import numpy as np


def label_log_chance(logp, label):
    def add(a, b):
        if a < b:
            a, b = b, a
        return a if b == -math.inf else a + math.log1p(math.exp(b - a))

    logp = logp.tolist()
    places = [0]
    for sound in label.tolist():
        places += [sound, 0]
    now = [-math.inf] * len(places)
    for i in range(min(2, len(places))):
        now[i] = logp[0][places[i]]
    for row in logp[1:]:
        new = []
        for i, symbol in enumerate(places):
            total = now[i]
            if i >= 1:
                total = add(total, now[i - 1])
            if i >= 2 and symbol != 0 and symbol != places[i - 2]:
                total = add(total, now[i - 2])
            new.append(total + row[symbol])
        now = new
    return now[0] if len(now) == 1 else add(now[-1], now[-2])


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
