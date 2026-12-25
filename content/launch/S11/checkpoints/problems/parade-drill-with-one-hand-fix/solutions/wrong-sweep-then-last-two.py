import sys
data = [int(x) for x in sys.stdin.read().split()]
n, m = data[0], data[1]
row = data[2:2 + n]
b = data[2 + n:2 + 2 * n]
for j in range(n - 2):
    t = (b[j] - row[j]) % m
    row[j] = b[j]
    row[j + 1] = (row[j + 1] - 2 * t) % m
    row[j + 2] = (row[j + 2] + t) % m
x = row[n - 2] != b[n - 2]
y = row[n - 1] != b[n - 1]
if not x and not y:
    print(n, 1)
elif x and y:
    print(0, 0)
else:
    print(1, n - 1 if x else n)
