import sys
import numpy as np


def join_plain(codes, table):
    """The tokens of one ordinary piece: the highest fitting row first, all its places."""
    rows = table.tolist()
    rank = {(left, right): r for r, (left, right, _) in enumerate(rows)}
    piece = [int(x) for x in codes]
    while len(piece) > 1:
        found = [rank.get(pair, len(rows)) for pair in zip(piece, piece[1:])]
        best = min(found)
        if best == len(rows):
            break
        out, j = [], 0
        while j < len(piece):
            if j < len(found) and found[j] == best:
                out.append(rows[best][2])
                j += 2
            else:
                out.append(piece[j])
                j += 1
        piece = out
    return piece


def encode_with_marks(text, marks, mark_ids, allowed, table):
    letters = text.tolist()
    usable = [(m.tolist(), int(i)) for m, i, ok in zip(marks, mark_ids, allowed) if ok]
    usable.sort(key=lambda mark: -len(mark[0]))
    pieces = [letters]
    for name, number in usable:
        after = []
        for piece in pieces:
            if isinstance(piece, int):
                after.append(piece)
                continue
            begin = i = 0
            while i < len(piece):
                if piece[i:i + len(name)] == name:
                    after += [piece[begin:i], number]
                    i += len(name)
                    begin = i
                else:
                    i += 1
            after.append(piece[begin:])
        pieces = after
    answer = []
    for piece in pieces:
        answer += [piece] if isinstance(piece, int) else join_plain(piece, table)
    return np.array(answer, dtype=np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, g, n = (int(x) for x in data[at:at + 3])
        at += 3
        table = data[at:at + 3 * m].reshape(m, 3).copy()
        at += 3 * m
        marks, mark_ids, allowed = [], [], []
        for _ in range(g):
            size = int(data[at + 2])
            mark_ids.append(int(data[at]))
            allowed.append(int(data[at + 1]))
            marks.append(data[at + 3:at + 3 + size].copy())
            at += 3 + size
        text = data[at:at + n].copy()
        at += n
        ids = encode_with_marks(text, marks, np.array(mark_ids, dtype=np.int64), np.array(allowed, dtype=np.int64), table)
        print(len(ids))
        print(*[int(x) for x in ids])


main()
