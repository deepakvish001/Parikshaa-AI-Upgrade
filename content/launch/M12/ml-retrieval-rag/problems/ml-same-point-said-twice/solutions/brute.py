import sys


def like(a, b):
    top = sum(x * y for x, y in zip(a, b))
    size = (sum(x * x for x in a) * sum(y * y for y in b)) ** 0.5
    return top / size if size > 0 else 0.0


def pick_notes(query, notes, k, lam):
    ids, values = [], []
    while len(ids) < k:
        table = []
        for i, note in enumerate(notes):
            if i in ids:
                continue
            echo = max([0.0] + [like(note, notes[j]) for j in ids])
            table.append((i, lam * like(query, note) - (1 - lam) * echo))
        top = max(v for _, v in table)
        for i, v in table:
            if v >= top - 1e-9:
                ids.append(i)
                values.append(v)
                break
    return ids, values


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, k, lam = int(rows[at][0]), int(rows[at][2]), float(rows[at][3])
        query = [int(x) for x in rows[at + 1]]
        notes = [[int(x) for x in r] for r in rows[at + 2:at + 2 + n]]
        at += 2 + n
        ids, values = pick_notes(query, notes, k, lam)
        print(*ids)
        print(" ".join("%.6f" % v for v in values))


main()
