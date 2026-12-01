import sys

# Brute force: work on the number as text. Add up its characters as digits until one character is left.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = data[k]
    steps = 0
    while len(s) > 1:
        s = str(sum(int(c) for c in s))
        steps += 1
    out.append(f"{s} {steps}")
print("\n".join(out))
