import sys

# Plainly correct: after every sale count both totals again from scratch, write down who is
# strictly ahead (skip ties), then count neighbours in that list that differ. O(n^2), tiny tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    leaders = []
    for i in range(n):
        a = s[:i + 1].count("A")
        b = s[:i + 1].count("B")
        if a > b:
            leaders.append("A")
        elif b > a:
            leaders.append("B")
    changes = sum(1 for j in range(1, len(leaders)) if leaders[j] != leaders[j - 1])
    out.append(str(changes))
print("\n".join(out))
