import sys

# Mistake: flips the sign of a[v - 1] every time v is seen, instead of only making it negative.
# A number seen 2 (or 4) times flips back to positive and is reported as missing.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
for i in range(n):
    v = abs(a[i])
    a[v - 1] = -a[v - 1]
missing = [i + 1 for i in range(n) if a[i] > 0]
print(" ".join(map(str, missing)) if missing else "NONE")
