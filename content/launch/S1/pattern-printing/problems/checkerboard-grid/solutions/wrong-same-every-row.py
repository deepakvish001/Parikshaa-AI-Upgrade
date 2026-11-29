import sys

data = sys.stdin.read().split()
r = int(data[0])
c = int(data[1])
for i in range(1, r + 1):
    row = ""
    for j in range(1, c + 1):
        if j % 2 == 1:                 # looks only at the column: every row comes out the same
            row += "#"
        else:
            row += "."
    print(row)
