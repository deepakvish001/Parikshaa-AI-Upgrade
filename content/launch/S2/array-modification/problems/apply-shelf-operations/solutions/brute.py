import sys

# Brute force: let a Python list do the work with insert, pop and reverse.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
shelf = [int(v) for v in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    op = data[pos]
    if op == "I":
        shelf.insert(int(data[pos + 1]) - 1, int(data[pos + 2]))
        pos += 3
    elif op == "D":
        shelf.pop(int(data[pos + 1]) - 1)
        pos += 2
    else:
        shelf.reverse()
        pos += 1
print(" ".join(map(str, shelf)))
