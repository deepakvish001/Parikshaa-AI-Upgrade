import sys
import numpy as np


def chat_surprise(P, words, lengths):
    V = P.shape[0] - 1
    at, total = 0, 0.0
    for m in lengths:
        chat = words[at:at + m]
        at += m
        before, product = V, 1.0
        for w in chat:
            product *= P[before, w]
            before = w
        total += product ** (-1.0 / m)
    perplexity = total / len(lengths)
    return np.log2(perplexity), perplexity


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n = int(data[at]), int(data[at + 1])
        at += 2
        size = (V + 1) * (V + 1)
        P = np.array(data[at:at + size], dtype=np.float64).reshape(V + 1, V + 1)
        at += size
        lengths, words = [], []
        for _ in range(n):
            m = int(data[at])
            lengths.append(m)
            words += data[at + 1:at + 1 + m]
            at += 1 + m
        H, perplexity = chat_surprise(P, np.array(words, dtype=np.int64), np.array(lengths, dtype=np.int64))
        print("%.6f %.6f" % (H + 0.0, perplexity))


main()
