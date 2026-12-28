import sys
import numpy as np


def fill_rows(notes, width):
    rows, used = [], width
    for note in notes:
        if used + len(note) > width:
            rows.append([])
            used = 0
        rows[-1].extend(note)
        used += len(note)
    R = len(rows)
    tokens = np.zeros((R, width), dtype=np.int64)
    for r, row in enumerate(rows):
        tokens[r, :len(row)] = row
    places = np.tile(np.arange(width), (R, 1))
    may_look = np.tile(np.tril(np.ones((width, width), dtype=bool)), (R, 1, 1))
    goals = np.full((R, width), -1)
    goals[:, :-1] = tokens[:, 1:]
    return tokens, places, may_look, goals


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, width = int(data[at]), int(data[at + 1])
        at += 2
        notes = []
        for _ in range(n):
            size = int(data[at])
            notes.append(np.array(data[at + 1:at + 1 + size], dtype=np.int64))
            at += 1 + size
        tokens, places, may_look, goals = fill_rows(notes, width)
        out = [str(len(tokens))]
        for r in range(len(tokens)):
            look = np.asarray(may_look[r], dtype=np.int64)
            for part in (tokens[r], places[r], goals[r], look.sum(axis=1), look @ np.arange(1, width + 1)):
                out.append(" ".join(str(int(x)) for x in part))
        print("\n".join(out))


main()
