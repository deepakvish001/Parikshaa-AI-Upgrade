import sys
import numpy as np


def best_lines(table, beam, longest, alpha):
    kept = [([], 0.0)]
    for length in range(1, longest + 1):
        pool = []
        for words, total in kept:
            if words and words[-1] == 0:
                score = total / len(words) ** alpha
                pool.append((-round(score, 9), words, total))
                continue
            totals = total + table[words[-1] if words else 0]
            shown = np.round(totals / length ** alpha, 9)
            for w in np.argsort(-shown, kind="stable")[:beam].tolist():
                pool.append((-float(shown[w]), words + [w], float(totals[w])))
        pool.sort(key=lambda item: item[:2])
        kept = [(words, total) for _, words, total in pool[:beam]]
        if all(words[-1] == 0 for words, _ in kept):
            break
    return [(words, total / len(words) ** alpha) for words, total in kept]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        size, beam, longest, alpha = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = np.array(data[at:at + size * size], dtype=np.float64).reshape(size, size)
        at += size * size
        lines = best_lines(table, beam, longest, alpha)
        print(len(lines))
        for words, score in lines:
            print("%.6f %s" % (score, " ".join(map(str, words))))


main()
