# Args: seed t rows cols p alpha [mode]. Prints t puzzles.
# Each puzzle: a rows x cols grid where a cell is a slot cell ('-') with probability p percent.
# A '-' cell that is in no run of length >= 2 (across or down) becomes a wall '+'.
# The grid needs 2 to 8 slots. Then every slot cell gets a random letter from the first `alpha`
# letters of the alphabet, and the words are read off the slots, so crossings always agree.
# The words must be different, and the puzzle must have exactly one solution (checked by
# counting solutions, stopping at 2); otherwise everything is drawn again.
# Modes: random (default); full: like random but needs exactly 8 slots;
#        equal: exactly 8 slots, all of length p: runs of p cells are added one at a time at
#            random places, and a run is kept only if afterwards every slot still has length p.
#            One such pattern is made per test and used for all t puzzles, with new letters.
import random
import sys

sys.setrecursionlimit(10000)
args = sys.stdin.readline().split()
seed, t, rows, cols, p, alpha = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[:alpha]


def find_slots(g):
    R, C = len(g), len(g[0])
    found = []
    for r in range(R):
        c = 0
        while c < C:
            if g[r][c] != '+':
                s = c
                while c < C and g[r][c] != '+':
                    c += 1
                if c - s >= 2:
                    found.append([(r, x) for x in range(s, c)])
            else:
                c += 1
    for c in range(C):
        r = 0
        while r < R:
            if g[r][c] != '+':
                s = r
                while r < R and g[r][c] != '+':
                    r += 1
                if r - s >= 2:
                    found.append([(y, c) for y in range(s, r)])
            else:
                r += 1
    return found


def count_solutions(g, slots, words, limit):
    g = [row[:] for row in g]
    used = [False] * len(words)
    found = [0]

    def go(k):
        if found[0] >= limit:
            return
        if k == len(slots):
            found[0] += 1
            return
        cells = slots[k]
        for i, w in enumerate(words):
            if used[i] or len(w) != len(cells):
                continue
            if any(g[r][c] != '-' and g[r][c] != w[j] for j, (r, c) in enumerate(cells)):
                continue
            wrote = []
            for j, (r, c) in enumerate(cells):
                if g[r][c] == '-':
                    g[r][c] = w[j]
                    wrote.append((r, c))
            used[i] = True
            go(k + 1)
            used[i] = False
            for r, c in wrote:
                g[r][c] = '-'

    go(0)
    return found[0]


state = {"pattern": None, "fails": 0}


def equal_pattern():
    g = [['+'] * cols for _ in range(rows)]
    count = 0
    for _ in range(400):
        if count == 8:
            return g
        down = rng.randrange(2)
        r0 = rng.randrange(rows - (p - 1) * down)
        c0 = rng.randrange(cols - (p - 1) * (1 - down))
        trial = [row[:] for row in g]
        for j in range(p):
            trial[r0 + j * down][c0 + j * (1 - down)] = '-'
        slots = find_slots(trial)
        if len(slots) == count + 1 and all(len(s) == p for s in slots):
            g = trial
            count += 1
    return None


def make():
    while True:
        if mode == "equal":
            if state["fails"] >= 30:
                state["pattern"], state["fails"] = None, 0  # it never gives one solution: draw again
            while state["pattern"] is None:
                state["pattern"] = equal_pattern()
            state["fails"] += 1
            g = [row[:] for row in state["pattern"]]
        else:
            g = [['-' if rng.randrange(100) < p else '+' for _ in range(cols)] for _ in range(rows)]
        cover = set()
        for s in find_slots(g):
            cover.update(s)
        for r in range(rows):
            for c in range(cols):
                if g[r][c] == '-' and (r, c) not in cover:
                    g[r][c] = '+'
        slots = find_slots(g)
        if not 2 <= len(slots) <= 8:
            continue
        if mode == "full" and len(slots) != 8:
            continue
        sol = [row[:] for row in g]
        for r in range(rows):
            for c in range(cols):
                if sol[r][c] == '-':
                    sol[r][c] = rng.choice(LETTERS)
        words = ["".join(sol[r][c] for r, c in s) for s in slots]
        if len(set(words)) != len(words):
            continue
        rng.shuffle(words)
        if count_solutions(g, slots, words, 2) != 1:
            continue
        state["fails"] = 0
        return g, words


out = [str(t)]
for _ in range(t):
    g, words = make()
    out.append(f"{rows} {cols} {len(words)}")
    out.extend("".join(row) for row in g)
    out.extend(words)
print("\n".join(out))
