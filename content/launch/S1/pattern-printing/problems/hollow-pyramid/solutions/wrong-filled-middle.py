import sys

data = sys.stdin.read().split()
n = int(data[0])
for i in range(1, n + 1):
    row = ""
    for s in range(n - i):
        row += " "
    for k in range(1, 2 * i):
        row += "*"                     # fills every place: a full pyramid, not an outline
    print(row)
