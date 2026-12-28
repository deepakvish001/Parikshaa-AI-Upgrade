import sys
import numpy as np


def fill_rows(notes, width):
    starts, r, used = [], -1, width
    for note in notes:
        if used + len(note) > width:
            r, used = r + 1, 0
        starts.append((r, used))
        used += len(note)
    shape = (r + 1, width)
    tokens = np.zeros(shape, dtype=np.int64)
    places = np.zeros(shape, dtype=np.int64)
    owner = np.full(shape, -1)
    for k, (note, (r, at)) in enumerate(zip(notes, starts)):
        tokens[r, at:at + len(note)] = note
        places[r, at:at + len(note)] = at + np.arange(len(note))
        owner[r, at:at + len(note)] = k
    filled = owner >= 0
    may_look = (owner[:, :, None] == owner[:, None, :]) & filled[:, :, None]
    may_look &= np.tril(np.ones((width, width), dtype=bool))
    goals = np.full(shape, -1)
    go_on = (owner[:, 1:] == owner[:, :-1]) & filled[:, 1:]
    goals[:, :-1][go_on] = tokens[:, 1:][go_on]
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
