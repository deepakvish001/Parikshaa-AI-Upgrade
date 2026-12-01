import sys

# Bug: uses the position from the input as a 0-based index. drop-at 1 removes the 2nd
# element instead of the 1st, and drop-at n on a list of n raises IndexError.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    op, x = data[pos], int(data[pos + 1])
    pos += 2
    if op == b"drop-at":
        a.pop(x)
    elif x in a:
        a.remove(x)
print(" ".join(map(str, a)) if a else "EMPTY")
