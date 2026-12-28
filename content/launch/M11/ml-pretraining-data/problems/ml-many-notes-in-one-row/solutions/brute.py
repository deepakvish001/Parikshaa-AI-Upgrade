import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, width = data[at], data[at + 1]
        at += 2
        notes = []
        for _ in range(n):
            size = data[at]
            notes.append(data[at + 1:at + 1 + size])
            at += 1 + size
        rows = [[]]
        for which, note in enumerate(notes):
            if len(rows[-1]) + len(note) > width:
                rows.append([])
            for k in range(len(note)):
                rows[-1].append((which, k))
        print(len(rows))
        for row in rows:
            row = row + [None] * (width - len(row))
            tokens, places, goals, many, total = [], [], [], [], []
            for i, spot in enumerate(row):
                if spot is None:
                    tokens.append(0)
                    places.append(0)
                    goals.append(-1)
                    many.append(0)
                    total.append(0)
                    continue
                which, k = spot
                note = notes[which]
                tokens.append(note[k])
                places.append(k)
                goals.append(note[k + 1] if k + 1 < len(note) else -1)
                seen = [j + 1 for j in range(i + 1) if row[j][0] == which]
                many.append(len(seen))
                total.append(sum(seen))
            for out in (tokens, places, goals, many, total):
                print(" ".join(map(str, out)))


main()
