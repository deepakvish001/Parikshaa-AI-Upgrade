import sys
import numpy as np


def fourth_words(E, questions):
    size = np.linalg.norm(E, axis=1, keepdims=True)
    unit = E / np.where(size > 0, size, 1.0)
    a, b, c = questions.T
    g = unit[b] - unit[a] + unit[c]
    long = np.linalg.norm(g, axis=1, keepdims=True)
    real = long >= 1e-9
    scores = np.where(real, (g @ unit.T) / np.where(real, long, 1.0), 0.0)
    rows = np.arange(len(questions))
    scores[rows[:, None], questions] = -np.inf
    top = scores.max(axis=1, keepdims=True)
    best = len(E) - 1 - np.argmax((scores >= top - 1e-9)[:, ::-1], axis=1)
    return best, scores[rows, best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, d, m = [int(x) for x in data[at:at + 3]]
        at += 3
        E = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        questions = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        ids, scores = fourth_words(E, questions)
        for i, s in zip(ids, scores):
            print("%d %.6f" % (i, s))


main()
