import sys
import numpy as np


def best_seats(S, cap):
    n, E = S.shape
    far = 10 ** 12
    seat, load = np.full(n, -1), np.zeros(E, dtype=np.int64)
    move, who = np.full((E, E), far), np.zeros((E, E), dtype=np.int64)
    every = np.arange(E)
    for q in range(n):
        dist, came = -S[q], np.full(E, -1)
        while True:
            through = dist[:, None] + move
            via = through.argmin(axis=0)
            cost = through[via, every]
            better = cost < dist
            if not better.any():
                break
            dist, came = np.where(better, cost, dist), np.where(better, via, came)
            straight = -S[q]
            came = np.where(straight[via] + move[via, every] < straight, via, -1)
            dist = np.minimum(straight, cost)
            came[came[came] >= 0] = -1
            dist = np.where(came >= 0, dist, straight)
            break
        e = int(np.where(load < cap, dist, far).argmin())
        load[e] += 1
        touched = [e]
        while came[e] >= 0:
            p = int(came[e])
            seat[who[p, e]] = e
            touched.append(p)
            e = p
        seat[q] = e
        for p in touched:
            members = np.nonzero(seat == p)[0]
            loss = S[members, p][:, None] - S[members]
            first = loss.argmin(axis=0)
            move[p], who[p] = loss[first, every], members[first]
            move[p, p] = far
    return seat


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, cap = (int(v) for v in data[at:at + 3])
        at += 3
        S = np.array(data[at:at + n * E], dtype=np.int64).reshape(n, E)
        at += n * E
        seat = best_seats(S, cap)
        print(" ".join(str(int(v)) for v in np.asarray(seat).reshape(n)))


main()
