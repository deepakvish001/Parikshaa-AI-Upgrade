import sys

n = int(sys.stdin.read().split()[0])
k = 1
for i in range(1, n + 1):
    row = ""
    for j in range(1, i + 1):
        if j > 1:
            row += " "
        row += str(k)
    k += 1                        # moves on only once per row: prints 1 / 2 2 / 3 3 3
    print(row)
