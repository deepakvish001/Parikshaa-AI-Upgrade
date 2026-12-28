import sys
import numpy as np


def find_wanted(ticked, others):
    place = {}
    for note in ticked + others:
        for word in note:
            place.setdefault(word, len(place))

    def count(notes):
        table = np.zeros((len(notes), len(place)))
        for i, note in enumerate(notes):
            for word in note:
                table[i, place[word]] += 1
        return table

    known, mixed = count(ticked).sum(axis=0), count(others)
    whole = mixed.sum(axis=0)

    def log_share(total):
        return np.log((total + 0.3) / (total + 0.3).sum())

    chance = np.zeros(len(others))
    share = 0.5
    for _ in range(40):
        part = chance @ mixed
        lean = log_share(known + part) - log_share(np.maximum(whole - part, 0.0))
        z = mixed @ lean + np.log(share / (1.0 - share))
        chance = 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
        share = float(np.clip(chance.mean(), 0.05, 0.95))
    out = np.zeros(len(others), dtype=np.int64)
    out[np.argsort(-chance, kind="stable")[:len(ticked)]] = 1
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, m, n, _ = map(int, rows[at].split())
        notes = [row.split() for row in rows[at + 1:at + 1 + m + n]]
        at += 1 + m + n
        print(*[int(x) for x in find_wanted(notes[:m], notes[m:])])


main()
