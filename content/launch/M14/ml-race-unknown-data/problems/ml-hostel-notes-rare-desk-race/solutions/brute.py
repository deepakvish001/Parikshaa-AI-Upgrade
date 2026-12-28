import sys
import math


def route_notes(notes, desk, k, fresh):
    seen_in = {}
    for note in notes:
        for w in set(note):
            seen_in[w] = seen_in.get(w, 0) + 1
    rare = {w: math.log(len(notes) / c) for w, c in seen_in.items()}

    def arrow(note):
        out = {}
        for w in note:
            if w in rare:
                out[w] = out.get(w, 0.0) + rare[w]
        size = math.sqrt(sum(v * v for v in out.values())) or 1.0
        return {w: v / size for w, v in out.items()}

    middle = [{} for _ in range(k)]
    for note, c in zip(notes, desk):
        for w, v in arrow(note).items():
            middle[c][w] = middle[c].get(w, 0.0) + v
    sizes = [math.sqrt(sum(v * v for v in mid.values())) or 1.0 for mid in middle]
    out = []
    for note in fresh:
        a = arrow(note)
        marks = [sum(v * middle[c].get(w, 0.0) for w, v in a.items()) / sizes[c] for c in range(k)]
        out.append(marks.index(max(marks)))
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, k, m = (int(v) for v in rows[at].split()[2:])
        old = [row.split() for row in rows[at + 1:at + 1 + n]]
        fresh = [row.split() for row in rows[at + 1 + n:at + 1 + n + m]]
        at += 1 + n + m
        print(*route_notes([row[1:] for row in old], [int(row[0]) for row in old], k, fresh))


main()
