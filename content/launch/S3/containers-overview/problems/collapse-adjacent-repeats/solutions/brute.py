import sys

# Plainly correct: stand at the start of a run, walk right while the value stays the same,
# write down the value and how far we walked, and jump to the first different value.
data = sys.stdin.read().split()
n = int(data[0])
seq = [int(t) for t in data[1:1 + n]]
values, counts = [], []
i = 0
while i < n:
    j = i
    while j < n and seq[j] == seq[i]:
        j += 1
    values.append(seq[i])
    counts.append(j - i)
    i = j
print(" ".join(map(str, values)))
print(" ".join(map(str, counts)))
