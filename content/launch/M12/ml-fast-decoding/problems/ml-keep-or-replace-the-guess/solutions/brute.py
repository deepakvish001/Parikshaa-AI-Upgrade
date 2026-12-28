import sys
from fractions import Fraction


def one(P, Q, guess, u, r):
    kept = 0
    for i in range(len(guess)):
        x = guess[i]
        p = Fraction(P[i][x], sum(P[i]))
        q = Fraction(Q[i][x], sum(Q[i]))
        if u[i] < min(Fraction(1), p / q):
            kept += 1
        else:
            break
    row = P[kept]
    chances = [Fraction(w, sum(row)) for w in row]
    if kept < len(guess):
        other = Q[kept]
        chances = [max(Fraction(0), c - Fraction(w, sum(other))) for c, w in zip(chances, other)]
        whole = sum(chances)
        chances = [c / whole for c in chances]
    run = Fraction(0)
    for token, c in enumerate(chances):
        run += c
        if run > r:
            return kept, token, float(c)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, k, V = [int(x) for x in data[at:at + 3]]
        at += 3
        for _ in range(B):
            rows = []
            for _ in range(2 * k + 1):
                rows.append([int(x) for x in data[at:at + V]])
                at += V
            guess = [int(x) for x in data[at:at + k]]
            at += k
            u = [Fraction(x) for x in data[at:at + k]]
            at += k
            r = Fraction(data[at])
            at += 1
            print("%d %d %.6f" % one(rows[:k + 1], rows[k + 1:], guess, u, r))


main()
