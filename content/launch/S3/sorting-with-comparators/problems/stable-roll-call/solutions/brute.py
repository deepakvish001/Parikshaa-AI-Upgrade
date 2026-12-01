import sys

# Plainly correct, O(n^2): insertion sort that moves a child left only past a STRICTLY higher class.
# A child never jumps over another child of the same class, so the input order inside a class is kept.
data = sys.stdin.read().split()
n = int(data[0])
p = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
for i in range(1, n):
    j = i
    while j > 0 and p[j - 1][1] > p[j][1]:
        p[j - 1], p[j] = p[j], p[j - 1]
        j -= 1
print("\n".join(f"{name} {c}" for name, c in p))
