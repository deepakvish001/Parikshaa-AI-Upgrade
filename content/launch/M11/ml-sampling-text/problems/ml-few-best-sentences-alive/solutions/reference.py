import sys
import numpy as np


def best_sentence(table, width, longest, alpha):
    V = table.shape[0]
    total = np.zeros(1)
    last = np.zeros(1, dtype=np.int64)
    place = np.zeros(1, dtype=np.int64)
    history = []
    best, where = -np.inf, None
    for step in range(1, longest + 1):
        candidates = (total[:, None] + table[last]).ravel()
        room = min(width, len(candidates))
        least = np.partition(candidates, len(candidates) - room)[len(candidates) - room]
        able = np.flatnonzero(candidates >= least)
        order = able[np.argsort(-candidates[able], kind="stable")[:width]]
        parent, word = np.divmod(order, V)
        kept = candidates[order]
        history.append((place[parent], word))
        done = np.flatnonzero((word == 0) | (step == longest))
        if len(done):
            score = kept[done[0]] / step ** alpha
            if score > best + 1e-9:
                best, where = score, (step - 1, int(done[0]))
        place = np.flatnonzero(word != 0)
        total, last = kept[place], word[place]
        if len(place) == 0:
            break
    words = []
    step, at = where
    while step >= 0:
        words.append(int(history[step][1][at]))
        at = int(history[step][0][at])
        step -= 1
    return words[::-1], float(best)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, width, longest, alpha = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = np.array(data[at:at + V * V], dtype=np.float64).reshape(V, V)
        at += V * V
        words, score = best_sentence(table, width, longest, alpha)
        print(" ".join(str(int(x)) for x in words))
        print("%.6f" % score)


main()
