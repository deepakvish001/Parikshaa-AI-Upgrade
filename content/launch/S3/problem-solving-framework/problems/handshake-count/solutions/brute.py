import sys

# Plainly correct: people arrive one by one, and the person who arrives k-th
# shakes hands with the k - 1 people already in the hall. O(n) per reunion.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    n = int(data[1 + i])
    total = 0
    for k in range(1, n + 1):
        total += k - 1
    out.append(str(total))
print("\n".join(out))
