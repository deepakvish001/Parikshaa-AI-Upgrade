import sys

data = sys.stdin.read().split()
n = int(data[0])
for r in range(n):
    v = 1
    row = "1"
    for k in range(r):
        v = v // (k + 1) * (r - k)     # divides before it multiplies: the division is not exact, so it cuts
        row += " " + str(v)
    print(row)
