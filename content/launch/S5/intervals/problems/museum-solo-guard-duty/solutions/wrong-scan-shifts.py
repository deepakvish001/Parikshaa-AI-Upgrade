import sys

# Slow: cuts time at every start and end, and for each piece looks at every shift to see who
# is on duty. Correct, but about 6 * 10^4 pieces times 3 * 10^4 shifts.
data = sys.stdin.buffer.read().split()
n = int(data[0])
gs = [int(data[1 + 3 * k]) for k in range(n)]
ls = [int(data[2 + 3 * k]) for k in range(n)]
rs = [int(data[3 + 3 * k]) for k in range(n)]
xs = sorted(set(ls) | set(rs))
solo = {}
total = longest = run = 0
run_g = -1
for j in range(len(xs) - 1):
    a, b = xs[j], xs[j + 1]
    cnt, who = 0, -1
    for k in range(n):
        if ls[k] <= a and b <= rs[k]:
            cnt += 1
            who = gs[k]
    if cnt == 1:
        total += b - a
        solo[who] = solo.get(who, 0) + b - a
        run = run + (b - a) if run_g == who else b - a
        run_g = who
        longest = max(longest, run)
    else:
        run_g, run = -1, 0
if total == 0:
    print(0, -1, 0, 0)
else:
    best = max(solo.values())
    print(total, min(g for g in solo if solo[g] == best), best, longest)
