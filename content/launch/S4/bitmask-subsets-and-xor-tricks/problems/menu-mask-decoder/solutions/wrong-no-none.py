import sys

# Mistake: forgets the code 0. The order with no dish prints only " 0" (an empty list of
# names joined, then the total) instead of "none 0".
data = sys.stdin.read().split()
n = int(data[0])
name = data[1:2 * n + 1:2]
price = [int(x) for x in data[2:2 * n + 2:2]]
q = int(data[2 * n + 1])
out = []
for j in range(q):
    m = int(data[2 * n + 2 + j])
    picked = [name[i] for i in range(n) if (m >> i) & 1]
    total = sum(price[i] for i in range(n) if (m >> i) & 1)
    out.append(" ".join(picked) + " " + str(total))
sys.stdout.write("\n".join(out) + "\n")
