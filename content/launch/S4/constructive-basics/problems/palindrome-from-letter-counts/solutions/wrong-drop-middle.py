import sys

# Mistake: the odd letter's copies are split into 2 halves, but the 1 leftover copy that belongs in
# the middle is forgotten. For a = 2, d = 1, r = 2 it prints "arra": the d is missing.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(t):
    c = [int(x) for x in data[1 + 26 * k:27 + 26 * k]]
    odd = [i for i in range(26) if c[i] % 2 == 1]
    if len(odd) > 1:
        out.append("-1")
        continue
    left = "".join(chr(97 + i) * (c[i] // 2) for i in range(26))
    out.append(left + left[::-1])
sys.stdout.write("\n".join(out) + "\n")
