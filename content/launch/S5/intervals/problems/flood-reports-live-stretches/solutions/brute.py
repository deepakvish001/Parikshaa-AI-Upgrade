import sys

# Brute force: after every report, sort all reports so far and merge them again
# (touching stretches join), then count the stretches and add their lengths.
data = sys.stdin.read().split()
n = int(data[0])
reps = []
out = []
for k in range(n):
    reps.append((int(data[1 + 2 * k]), int(data[2 + 2 * k])))
    merged = []
    for l, r in sorted(reps):
        if merged and l <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], r)
        else:
            merged.append([l, r])
    out.append(f"{len(merged)} {sum(r - l for l, r in merged)}")
print("\n".join(out))
