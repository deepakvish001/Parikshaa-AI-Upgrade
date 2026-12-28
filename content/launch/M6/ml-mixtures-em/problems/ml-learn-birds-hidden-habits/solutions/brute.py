import sys
import math
from itertools import product


def learn_habits(start, trans, emit, songs, rounds):
    S, M = len(start), len(emit[0])
    history = []
    for _ in range(rounds):
        begins = [0.0] * S
        moves = [[0.0] * S for _ in range(S)]
        heard = [[0.0] * M for _ in range(S)]
        score = 0.0
        for song in songs:
            weights = []
            for z in product(range(S), repeat=len(song)):
                w = start[z[0]]
                for a, b in zip(z, z[1:]):
                    w *= trans[a][b]
                for i, o in zip(z, song):
                    if o >= 0:
                        w *= emit[i][o]
                if w > 0:
                    weights.append((w, z))
            whole = sum(w for w, _ in weights)
            score += math.log(whole)
            for w, z in weights:
                begins[z[0]] += w / whole
                for a, b in zip(z, z[1:]):
                    moves[a][b] += w / whole
                for i, o in zip(z, song):
                    if o >= 0:
                        heard[i][o] += w / whole
        history.append(score)
        start = [x / len(songs) for x in begins]
        trans = [[x / sum(new) for x in new] if sum(new) >= 1e-9 else old for new, old in zip(moves, trans)]
        emit = [[x / sum(new) for x in new] if sum(new) >= 1e-9 else old for new, old in zip(heard, emit)]
    return history, start, trans, emit


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, M, k, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        v = [float(x) for x in data[at:at + S * (1 + S + M)]]
        at += len(v)
        start = v[:S]
        trans = [v[S + i * S:S + i * S + S] for i in range(S)]
        emit = [v[S + S * S + i * M:S + S * S + i * M + M] for i in range(S)]
        songs = []
        for _ in range(k):
            n = int(data[at])
            songs.append([int(x) for x in data[at + 1:at + 1 + n]])
            at += 1 + n
        history, start, trans, emit = learn_habits(start, trans, emit, songs, rounds)
        for row in [history, start] + trans + emit:
            print(" ".join("%.6f" % x for x in row))


main()
