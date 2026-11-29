import math
import sys

data = sys.stdin.read().split()
n = int(data[0])
count = 0
for a in range(1, n + 1):
    for b in range(1, n + 1):          # b from 1: (3, 4, 5) and (4, 3, 5) are both counted
        if a == b:
            continue
        s = a * a + b * b
        if s > n * n:
            break
        c = int(math.sqrt(s))
        while c * c > s:
            c -= 1
        while (c + 1) * (c + 1) <= s:
            c += 1
        if c * c == s:
            count += 1
print(count)
