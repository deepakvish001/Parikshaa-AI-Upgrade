import sys

# Mistake: adds the squares 1, 4, 9, ... one by one. Correct, but n can be 10^18, so the loop
# would run 10^18 times.
data = sys.stdin.buffer.read().split()
q = int(data[0])
M = 1000000007
out = []
for t in range(q):
    n = int(data[1 + t])
    s = 0
    for i in range(1, n + 1):
        s = (s + i * i) % M
    out.append(str(s))
sys.stdout.write("\n".join(out) + "\n")
