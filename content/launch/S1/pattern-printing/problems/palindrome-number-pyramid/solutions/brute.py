# One loop over the 2i - 1 places of row i. The digit at place j is i - |i - j|:
# it grows by 1 up to the middle place j = i and then falls by 1.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    row = " " * (n - i)
    for j in range(1, 2 * i):
        row += str(i - abs(i - j))
    print(row)
