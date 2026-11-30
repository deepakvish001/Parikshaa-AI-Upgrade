import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 4):
    last = 0
    for j in range(1, n + 1):
        w = 3 if j % 4 == 2 else (1 if j % 4 == 0 else 2)   # rows 1 and 3 swapped: the wave starts downwards
        if w == r:
            last = j
    row = ""
    for j in range(1, last + 1):
        w = 3 if j % 4 == 2 else (1 if j % 4 == 0 else 2)
        row += "*" if w == r else " "
    print(row)
