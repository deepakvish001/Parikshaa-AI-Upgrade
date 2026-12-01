import sys

# Plainly correct: do exactly what the game says, with the number written as text.
data = sys.stdin.read().split()
q = int(data[0])
lines = []
for j in range(1, q + 1):
    s = data[j]
    steps = 0
    while len(s) > 1:
        s = str(sum(int(c) for c in s))
        steps += 1
    lines.append(f"{steps} {s}")
print("\n".join(lines))
