import sys

# Plainly correct: try every block of g chairs around the table (every start chair, wrapping past chair n),
# count the empty chairs inside it, and keep the smallest count. Each empty chair needs 1 swap.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
g = s.count("1")
best = None
for start in range(n):
    empty = 0
    for j in range(g):
        if s[(start + j) % n] == "0":
            empty += 1
    if best is None or empty < best:
        best = empty
print(best)
