import sys

# Plainly correct: the cutoff is the score at rank k; count every score equal to it.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for j in range(q):
    k = int(data[2 + n + j])
    cut = a[k - 1]
    tied = sum(1 for v in a if v == cut)
    out.append(f"{cut} {tied}")
print("\n".join(out))
