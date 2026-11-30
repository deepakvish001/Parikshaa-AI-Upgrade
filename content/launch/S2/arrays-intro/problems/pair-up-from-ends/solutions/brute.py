import sys

# Brute force: go through every student i from 0 to n - 1 and work out the partner n - 1 - i.
# Print the pair only from the left student (i < partner), so each pair appears once,
# and print a student alone when the partner is the student itself.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
pairs = []
alone = []
for i in range(n):
    p = n - 1 - i
    if i < p:
        pairs.append(f"{a[i]} {a[p]}")
    elif i == p:
        alone.append(str(a[i]))
print("\n".join(pairs + alone))
