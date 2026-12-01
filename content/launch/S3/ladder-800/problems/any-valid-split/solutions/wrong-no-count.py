import sys

# Right split, but prints only the weights of the left pan and forgets the line with
# their count k, so the checker reads the first weight as k.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for i in range(t):
    n, d = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    total = n * (n + 1) // 2
    if d > total or (total + d) % 2 != 0:
        out.append("-1")
        continue
    rest = (total + d) // 2
    left = []
    for w in range(n, 0, -1):
        if w <= rest:
            left.append(w)
            rest -= w
    out.append(" ".join(map(str, left)))
sys.stdout.write("\n".join(out) + "\n")
