import sys

# Mistake: puts the dishes that are not on the menu at the end in the order they were
# ordered, forgetting that the statement wants them by increasing code.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
pos = {b[i]: i for i in range(m)}
on = sorted((x for x in a if x in pos), key=lambda x: pos[x])
off = [x for x in a if x not in pos]
print(" ".join(map(str, on + off)))
