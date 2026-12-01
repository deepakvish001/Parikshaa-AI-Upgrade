import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    row = ""
    for j in range(1, n + 1):
        k = max(i, j, n + 1 - i, n + 1 - j)    # max instead of min: the corners get n, not 1
        if j > 1:
            row += " "
        row += str(k)
    print(row)
