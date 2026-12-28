import sys
import numpy as np


def first_shelf(book, stars, n_books, m, k):
    count = np.bincount(book, minlength=n_books)
    total = np.bincount(book, weights=stars, minlength=n_books)
    mean = (total[count > 0] / count[count > 0]).mean()
    weight = count + m
    scores = np.where(weight > 0, (total + m * mean) / np.maximum(weight, 1), mean)
    scores = np.round(scores, 9)
    shelf = np.argsort(-scores, kind="stable")[:k]
    return shelf, scores[shelf]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, n_books, m, k = (int(x) for x in data[at:at + 4])
        at += 4
        book = np.array(data[at:at + n], dtype=np.int64)
        at += n
        stars = np.array(data[at:at + n], dtype=np.int64)
        at += n
        shelf, scores = first_shelf(book, stars, n_books, m, k)
        out.append(" ".join(str(int(b)) for b in shelf))
        out.append(" ".join("%.9f" % s for s in scores))
    print("\n".join(out))


main()
