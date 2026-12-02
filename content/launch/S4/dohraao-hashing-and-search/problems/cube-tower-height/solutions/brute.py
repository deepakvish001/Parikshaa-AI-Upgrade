import sys

# The plainest idea: add cubes 1^3, 2^3, 3^3, ... while the next one still fits.
data = sys.stdin.read().split()
q = int(data[0])
for qi in range(q):
    n = int(data[1 + qi])
    k, total = 0, 0
    while total + (k + 1) ** 3 <= n:
        k += 1
        total += k ** 3
    print(k)
