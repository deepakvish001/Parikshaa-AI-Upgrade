import sys
import numpy as np


def training_pairs(sentences, draws, a, w):
    text = np.concatenate(sentences)
    share = np.bincount(text) / len(text)
    pairs = []
    for words, u in [(text, np.concatenate(draws))]:
        chance = np.sqrt(a / share[words])
        left = words[u < chance].tolist()
        for i, centre in enumerate(left):
            for j in range(max(0, i - w), min(len(left), i + w + 1)):
                if j != i:
                    pairs.append((centre, left[j]))
    return np.array(pairs, dtype=np.int64).reshape(-1, 2)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, a, w = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        sentences, draws = [], []
        for _ in range(s):
            k = int(data[at])
            sentences.append(np.array(data[at + 1:at + 1 + k], dtype=np.int64))
            at += 1 + k
            draws.append(np.array(data[at:at + k], dtype=np.float64))
            at += k
        pairs = training_pairs(sentences, draws, a, w)
        print(" ".join([str(len(pairs))] + ["%d:%d" % (c, x) for c, x in pairs]))


main()
