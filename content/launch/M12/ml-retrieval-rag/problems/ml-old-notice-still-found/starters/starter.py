import sys
import numpy as np


def find_notices(queries, notice, version, gone, vectors, k):
    answers = []
    for query in queries:
        score = vectors @ query
        top = np.argsort(-score, kind="stable")[:k]
        found = {}
        for i in top.tolist():
            name = int(notice[i])
            if gone[i] == 0 and name not in found:
                found[name] = int(score[i])
        answers.append(list(found.items()))
    return answers


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, q, k = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (3 + d)].reshape(n, 3 + d)
        at += n * (3 + d)
        queries = data[at:at + q * d].reshape(q, d)
        at += q * d
        for found in find_notices(queries, rows[:, 0], rows[:, 1], rows[:, 2], rows[:, 3:], k):
            print(" ".join("%d %d" % (name, score) for name, score in found) or "none")


main()
