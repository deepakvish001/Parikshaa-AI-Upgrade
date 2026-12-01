import sys

# Brute force: cut time at every start and end. For each piece, look at every shift to find
# who is on duty; if exactly one guard is, the piece is solo time for that guard.
data = sys.stdin.read().split()
n = int(data[0])
sh = [(int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])) for k in range(n)]
xs = sorted(set(x for g, l, r in sh for x in (l, r)))
solo = {}
total = longest = run = 0
run_g = None
for j in range(len(xs) - 1):
    a, b = xs[j], xs[j + 1]
    on = set(g for g, l, r in sh if l <= a and b <= r)
    if len(on) == 1:
        (w,) = on
        total += b - a
        solo[w] = solo.get(w, 0) + b - a
        run = run + (b - a) if run_g == w else b - a
        run_g = w
        longest = max(longest, run)
    else:
        run_g, run = None, 0
if total == 0:
    print(0, -1, 0, 0)
else:
    best = max(solo.values())
    g = min(w for w in solo if solo[w] == best)
    print(total, g, best, longest)
