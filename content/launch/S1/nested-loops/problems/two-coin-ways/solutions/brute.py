# The 2 full nested loops: every p from 0 to a // x and every q from 0 to a // y,
# counting the pairs that hit a exactly. Only fast for small a; used as a check.
import sys

a, x, y = (int(v) for v in sys.stdin.read().split()[:3])
count = 0
for p in range(a // x + 1):
    for q in range(a // y + 1):
        if p * x + q * y == a:
            count += 1
print(count)
