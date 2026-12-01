import sys

# Plainly correct: write down every cell the walk stands on, the start included, sort the
# list of (x, y) pairs, and count how many differ from the pair before them.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
x, y = 0, 0
cells = [(0, 0)]
for c in s:
    if c == "U":
        y += 1
    elif c == "D":
        y -= 1
    elif c == "L":
        x -= 1
    else:
        x += 1
    cells.append((x, y))
cells.sort()
count = 1
for i in range(1, len(cells)):
    if cells[i] != cells[i - 1]:
        count += 1
print(count)
