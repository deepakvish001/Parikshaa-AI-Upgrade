import sys

data = sys.stdin.read().split()
n = int(data[0])
for i in range(1, n + 1):
    row = ""
    for s in range(n - i):
        row += " "
    for d in range(1, i + 1):
        row += str(d)
    # forgets the falling half: row 3 is 123, not 12321
    print(row)
