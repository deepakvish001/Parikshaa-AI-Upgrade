import sys

# Plainly correct: keep a plain list, and before every smash sort it so the 2 heaviest blocks are
# at the end. O(n^2 log n), fine for the small tests. Python ints never overflow.
data = sys.stdin.read().split()
n = int(data[0])
blocks = [int(t) for t in data[1:1 + n]]
smashes = 0
while len(blocks) >= 2:
    blocks.sort()
    x = blocks.pop()
    y = blocks.pop()
    smashes += 1
    if x != y:
        blocks.append(x - y)
print(blocks[0] if blocks else 0, smashes)
