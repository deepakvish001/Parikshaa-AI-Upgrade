import sys
from itertools import permutations

# Slow idea: try every way to hand the k words to the k slots (k! orders) and check the
# whole grid only at the end. It is correct, but 8! = 40320 orders per puzzle, each
# checked cell by cell, is far too slow for 50 puzzles whose slots all have the same length.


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
        if any(len(words[wi]) != len(s) for s, wi in zip(slots, order)):
            continue
        # Write every word, then check at the end that every slot still reads its word.
        trial = [row[:] for row in g]
        for s, wi in zip(slots, order):
            for j, (r, c) in enumerate(s):
                trial[r][c] = words[wi][j]
        if all("".join(trial[r][c] for r, c in s) == words[wi] for s, wi in zip(slots, order)):
            answer = trial
            break
    out.extend("".join(row) for row in (answer or g))
print("\n".join(out))
