import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
n = data[0]
first = {(data[i], data[i + 1]) for i in range(1, n + 1, 2)}
try:
    out = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != 1 + n * (n - 1):
    no(f"expected {1 + n * (n - 1)} integers, got {len(out)}")
last = [0] * (n + 1)
met = set()
repeats = 0
for r in range(n - 1):
    row = out[1 + r * n:1 + (r + 1) * n]
    if sorted(row) != list(range(1, n + 1)):
        no(f"round {r + 1} does not have every child exactly once")
    games = list(zip(row[0::2], row[1::2]))
    if r == 0 and set(games) != first:
        no("the first round is not the one on the notice board")
    for w, b in games:
        key = (min(w, b), max(w, b))
        if key in met:
            no(f"children {w} and {b} play each other twice")
        met.add(key)
        repeats += (last[w] == 1) + (last[b] == 2)
        last[w], last[b] = 1, 2
if repeats < n - 2:
    no(f"the plan has {repeats} repeats, fewer than the proven smallest {n - 2}: the reference is wrong")
if out[0] != n - 2:
    no(f"the smallest total is {n - 2}, not {out[0]}")
if repeats != n - 2:
    no(f"the plan has {repeats} repeats, the smallest is {n - 2}")
