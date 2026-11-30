import sys

# Wrong: splits each line on spaces and keeps only the time, the name and the first word,
# so a message like "good morning sab ko" comes out as "good".
lines = sys.stdin.read().split("\n")
n, m = map(int, lines[0].split())
a = [lines[k].split() for k in range(1, n + 1)]
b = [lines[k].split() for k in range(n + 1, n + m + 1)]
out = []
i = j = 0
while i < n or j < m:
    if j == m or (i < n and a[i][0] <= b[j][0]):
        time, name, msg = a[i][0], a[i][1], a[i][2]
        i += 1
    else:
        time, name, msg = b[j][0], b[j][1], b[j][2]
        j += 1
    out.append(time + " " + name + " " + msg)
print("\n".join(out))
