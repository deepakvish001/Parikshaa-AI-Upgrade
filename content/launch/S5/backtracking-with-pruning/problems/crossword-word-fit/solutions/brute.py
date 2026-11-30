import sys
from itertools import permutations

# Brute force: try the orders of the words (which word goes into slot 0, slot 1, ...) one by
# one, writing each word and stopping an order at its first clash. Simple and correct.


def find_slots(g, rows, cols):
    found = []
    for r in range(rows):
        c = 0
        while c < cols:
            if g[r][c] != '+':
                s = c
                while c < cols and g[r][c] != '+':
                    c += 1
                if c - s >= 2:
                    found.append([(r, x) for x in range(s, c)])
            else:
                c += 1
    for c in range(cols):
        r = 0
        while r < rows:
            if g[r][c] != '+':
                s = r
                while r < rows and g[r][c] != '+':
                    r += 1
                if r - s >= 2:
                    found.append([(y, c) for y in range(s, r)])
            else:
                r += 1
    return found


data = sys.stdin.read().split()
pos = 0
t = int(data[pos]); pos += 1
out = []
for _ in range(t):
    rows, cols, k = map(int, data[pos:pos + 3]); pos += 3
    g = [list(data[pos + r]) for r in range(rows)]; pos += rows
    words = data[pos:pos + k]; pos += k
    slots = find_slots(g, rows, cols)
    answer = None
    for order in permutations(range(k)):
        trial = [row[:] for row in g]
        ok = True
        for s, wi in zip(slots, order):
            w = words[wi]
            if len(w) != len(s):
                ok = False
                break
            for j, (r, c) in enumerate(s):
                if trial[r][c] != '-' and trial[r][c] != w[j]:
                    ok = False
                    break
                trial[r][c] = w[j]
            if not ok:
                break
        if ok:
            answer = trial
            break
    out.extend("".join(row) for row in (answer or g))
print("\n".join(out))
