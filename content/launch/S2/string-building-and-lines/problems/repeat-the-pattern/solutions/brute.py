import sys

# Brute force: put k copies of w in a list and let "-".join place the dashes.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    w, k = data[1 + 2 * q], int(data[2 + 2 * q])
    copies = []
    for _ in range(k):
        copies.append(w)
    out.append("-".join(copies))
print("\n".join(out))
