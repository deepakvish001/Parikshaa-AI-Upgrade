import sys
import numpy as np


def route_notes(notes, desk, k, fresh):
    place = {}
    for note in notes:
        for w in note:
            place.setdefault(w, len(place))
    which = np.array([place[w] for note in notes for w in note])
    owner = np.repeat(desk, [len(note) for note in notes])
    counts = np.zeros((k, len(place)))
    np.add.at(counts, (owner, which), 1)
    counts += 0.2
    share = np.log(counts / counts.sum(axis=1, keepdims=True))
    busy = np.log(np.bincount(desk, minlength=k) / len(desk))
    sets = [set(note) for note in notes]
    return np.array([desk[max(range(len(sets)), key=lambda i: len(sets[i].intersection(note)))] for note in fresh])
    out = []
    for note in fresh:
        known = [place[w] for w in note if w in place]
        out.append(int(np.argmax(busy + share[:, known].sum(axis=1))))
    return np.array(out)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, k, m = (int(v) for v in rows[at].split()[2:])
        old = [row.split() for row in rows[at + 1:at + 1 + n]]
        fresh = [row.split() for row in rows[at + 1 + n:at + 1 + n + m]]
        at += 1 + n + m
        desk = np.array([int(row[0]) for row in old])
        print(" ".join(str(int(v)) for v in route_notes([row[1:] for row in old], desk, k, fresh)))


main()
