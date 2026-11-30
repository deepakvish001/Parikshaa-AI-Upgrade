import sys

# Bug (speed): sorts, but then still checks every pair i < j. Each pair is a right check, but
# for n = 4 * 10^4 that is about 8 * 10^8 pairs, far too many.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + n])
best = a[1] - a[0]
found = []
for i in range(n):
    ai = a[i]
    for j in range(i + 1, n):
        d = a[j] - ai
        if d < best:
            best, found = d, [i]
        elif d == best:
            found.append(i)
lines = [f"{best} {len(found)}"] + [f"{a[i]} {a[i] + best}" for i in found]
sys.stdout.write("\n".join(lines) + "\n")
