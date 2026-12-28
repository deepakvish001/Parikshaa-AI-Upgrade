import sys
import numpy as np


def meter_readings(text, left, right, base):
    rank = {}
    spell = [chr(s) for s in range(base)]
    for r, (a, b) in enumerate(zip(left.tolist(), right.tolist())):
        rank[(a, b)] = r
        spell.append(spell[a] + spell[b])
    token = {s: k for k, s in enumerate(spell)}
    lengths = sorted({len(s) for s in spell}, reverse=True)
    none = len(spell)

    def encode(word):
        row = [ord(c) for c in word]
        while len(row) > 1:
            best = min(rank.get(p, none) for p in zip(row, row[1:]))
            if best == none:
                break
            made, i = [], 0
            while i < len(row):
                if i + 1 < len(row) and rank.get((row[i], row[i + 1])) == best:
                    made.append(base + best)
                    i += 2
                else:
                    made.append(row[i])
                    i += 1
            row = made
        return row

    known = {}

    def side_by_side(u, v):
        if (u, v) not in known:
            known[(u, v)] = encode(spell[u] + spell[v]) == [u, v]
        return known[(u, v)]

    s = "".join(map(chr, text.tolist()))
    n = len(s)
    last = [-1] * (n + 1)
    count = [0] * (n + 1)
    for i in range(1, n + 1):
        for size in lengths:
            v = token.get(s[i - size:i]) if size <= i else None
            if v is None:
                continue
            if size == i or side_by_side(last[i - size], v):
                last[i] = v
                count[i] = count[i - size] + 1
                break
    return np.array(count[1:], dtype=np.int64)


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, base = (int(v) for v in data[at:at + 3])
        at += 3
        text = data[at:at + n].copy()
        at += n
        table = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        out = meter_readings(text, table[:, 0].copy(), table[:, 1].copy(), base)
        print(" ".join(map(str, out.tolist())))


main()
