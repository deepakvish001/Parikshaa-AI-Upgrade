import sys
import numpy as np


def learn_habits(start, trans, emit, songs, rounds):
    S, M = emit.shape
    history = []

    def rows(new, old):
        total = new.sum(axis=1, keepdims=True)
        full = total >= 1e-9
        return np.where(full, new / np.where(full, total, 1.0), old)

    for _ in range(rounds):
        begins, moves, heard = np.zeros(S), np.zeros((S, S)), np.zeros((S, M))
        score = 0.0
        last = np.zeros(S)
        table = np.column_stack([emit, np.ones(S)]).T
        for song in songs:
            n = len(song)
            fits = table[song]
            past, after, scale = np.empty((n, S)), np.ones((n, S)), np.empty(n)
            now = start * fits[0]
            for t in range(n):
                if t:
                    now = (past[t - 1] @ trans) * fits[t]
                scale[t] = now.sum()
                past[t] = now / scale[t]
            for t in range(n - 2, -1, -1):
                after[t] = trans @ (fits[t + 1] * after[t + 1]) / scale[t + 1]
            mood = past * after
            score += np.log(scale).sum()
            begins += mood[0]
            last = last + mood[-1]
            moves += trans * (past[:-1].T @ (fits[1:] * after[1:] / scale[1:, None]))
            for o in range(M):
                heard[:, o] += mood[song == o].sum(axis=0)
        history.append(score)
        start = begins / len(songs)
        stay = moves.sum(axis=1) + last
        trans = np.where((moves.sum(axis=1) >= 1e-9)[:, None], moves / np.where(stay > 0, stay, 1.0)[:, None], trans)
        emit = rows(heard, emit)
    return history, start, trans, emit


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, M, k, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        v = np.array(data[at:at + S * (1 + S + M)], dtype=np.float64)
        at += len(v)
        start = v[:S].copy()
        trans = v[S:S + S * S].reshape(S, S).copy()
        emit = v[S + S * S:].reshape(S, M).copy()
        songs = []
        for _ in range(k):
            n = int(data[at])
            songs.append(np.array(data[at + 1:at + 1 + n], dtype=np.int64))
            at += 1 + n
        history, start, trans, emit = learn_habits(start, trans, emit, songs, rounds)
        for row in [history, start] + list(trans) + list(emit):
            print(" ".join("%.6f" % x for x in row))


main()
