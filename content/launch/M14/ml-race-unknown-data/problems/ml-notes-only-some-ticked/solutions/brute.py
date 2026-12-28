import sys
import math


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, m, n, _ = map(int, rows[at].split())
        notes = [row.split() for row in rows[at + 1:at + 1 + m + n]]
        at += 1 + m + n
        vocab = {w for note in notes for w in note}
        # In the first round a note without a tick counts as unwanted.
        chance = [1.0] * m + [0.0] * n
        share = 0.5
        for _ in range(40):
            yes, no = dict.fromkeys(vocab, 0.3), dict.fromkeys(vocab, 0.3)
            for note, c in zip(notes, chance):
                for w in note:
                    yes[w] += c
                    no[w] += 1.0 - c
            all_yes, all_no = sum(yes.values()), sum(no.values())
            lean = {w: math.log(yes[w] / all_yes) - math.log(no[w] / all_no) for w in vocab}
            odds = math.log(share / (1.0 - share))
            for i in range(m, m + n):
                z = odds + sum(lean[w] for w in notes[i])
                chance[i] = 1.0 / (1.0 + math.exp(-max(-30.0, min(30.0, z))))
            share = min(0.95, max(0.05, sum(chance[m:]) / n))
        print(*[1 if c > 0.5 else 0 for c in chance[m:]])


main()
