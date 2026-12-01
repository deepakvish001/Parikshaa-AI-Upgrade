import sys

# Plainly correct, O(n * q): a taken flag per seat, and every request walks right from s
# until it meets a free seat or passes seat n.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
taken = [False] * (n + 2)
lines = []
for j in range(q):
    seat = int(data[2 + j])
    while seat <= n and taken[seat]:
        seat += 1
    if seat > n:
        lines.append("NONE")
    else:
        taken[seat] = True
        lines.append(str(seat))
print("\n".join(lines))
