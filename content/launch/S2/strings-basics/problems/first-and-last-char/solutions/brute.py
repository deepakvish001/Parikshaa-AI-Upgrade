import sys

# Brute force: walk the word from index 0, remember the first character seen,
# keep overwriting "last", and count the steps.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[1 + k]
    first = None
    last = None
    count = 0
    for ch in s:
        if first is None:
            first = ch
        last = ch
        count += 1
    out.append(first + " " + last + " " + str(count))
print("\n".join(out))
