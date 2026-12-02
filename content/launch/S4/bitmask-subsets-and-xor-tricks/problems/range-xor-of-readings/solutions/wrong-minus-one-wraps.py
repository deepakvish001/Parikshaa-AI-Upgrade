import sys

# Mistake: builds an inclusive 0-based prefix P[i] = a[0] ^ ... ^ a[i] (no box for "nothing")
# and answers P[r - 1] ^ P[l - 2]. For l = 1 that is P[-1], which Python quietly reads as the
# last box (the XOR of everything) instead of 0.
data = sys.stdin.buffer.read().split()
n = int(data[0])
P = []
acc = 0
for x in data[1:n + 1]:
    acc ^= int(x)
    P.append(acc)
total = P[-1]
q = int(data[n + 1])
out = []
for k in range(q):
    l, r = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
    inside = P[r - 1] ^ P[l - 2]
    out.append(f"{inside} {total ^ inside}")
sys.stdout.write("\n".join(out) + "\n")
