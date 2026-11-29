import sys

# Brute force: walk every minute of the day from 00:00 to 23:59. For each minute, write the lines of the
# first log with that time, then the lines of the second log with that time. 1440 passes over both logs.
lines = sys.stdin.read().split("\n")
n, m = map(int, lines[0].split())
a = lines[1:n + 1]
b = lines[n + 1:n + m + 1]
out = []
for minute in range(1440):
    stamp = f"{minute // 60:02d}:{minute % 60:02d}"
    for s in a:
        if s[:5] == stamp:
            out.append(s)
    for s in b:
        if s[:5] == stamp:
            out.append(s)
print("\n".join(out))
