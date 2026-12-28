import sys
import numpy as np


def finish_line(table, start, end, width, limit, alpha):
    V = table.shape[0]
    lines, totals, last = [[]], np.zeros(1, dtype=np.int64), np.array([start])
    finished = []
    for _ in range(limit):
        fresh = (totals[:, None] + table[last]).ravel()
        kept = np.argsort(-fresh, kind="stable")[:width]
        next_lines, next_totals = [], []
        for place in kept.tolist():
            row, word = divmod(place, V)
            line = lines[row] + [word]
            if word == end:
                finished.append((int(fresh[place]), line))
            else:
                next_lines.append(line)
                next_totals.append(int(fresh[place]))
        lines, totals = next_lines, np.array(next_totals, dtype=np.int64)
        last = np.array([line[-1] for line in lines], dtype=np.int64)
        if len(finished) >= width or not lines:
            break
    pool = finished if finished else list(zip(totals.tolist(), lines))
    best, answer = -np.inf, None
    for total, line in pool:
        final = total / max(1, len(line) - (line[-1] == end)) ** alpha
        if final > best + 1e-9:
            best, answer = final, line
    return best, answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, start, end, width, limit = (int(x) for x in data[at:at + 5])
        alpha = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + V * V], dtype=np.int64).reshape(V, V)
        at += V * V
        score, words = finish_line(table, start, end, width, limit, alpha)
        print("%.6f %d %s" % (score, len(words), " ".join(str(int(w)) for w in words)))


main()
