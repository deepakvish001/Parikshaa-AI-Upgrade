import sys

# Mistake: reads the written binary form bin(m) from left to right and gives its first digit
# to dish 0. But the left digit of a binary number is its highest bit, so the dishes are read
# in the wrong order (and a short code is matched to the wrong dishes).
data = sys.stdin.read().split()
n = int(data[0])
name = data[1:2 * n + 1:2]
price = [int(x) for x in data[2:2 * n + 2:2]]
q = int(data[2 * n + 1])
out = []
for j in range(q):
    m = int(data[2 * n + 2 + j])
    s = bin(m)[2:]
    picked, total = [], 0
    for i, c in enumerate(s):
        if c == "1" and i < n:
            picked.append(name[i])
            total += price[i]
    out.append(" ".join(picked or ["none"]) + " " + str(total))
sys.stdout.write("\n".join(out) + "\n")
