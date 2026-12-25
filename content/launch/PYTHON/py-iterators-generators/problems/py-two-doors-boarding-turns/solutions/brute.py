import sys

lines = sys.stdin.read().split("\n")
a, b = map(int, lines[0].split())
x = lines[1].split()[1:]
y = lines[2].split()[1:]
i = j = 0
out = []
while i < len(x) or j < len(y):
    out += x[i:i + a]
    i += a
    out += y[j:j + b]
    j += b
print(" ".join(out) if out else "-")
