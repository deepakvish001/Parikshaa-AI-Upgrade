# Counts every divisor of n (in pairs d and n / d, with no break) and says YES only when there are exactly 2.
import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(1, t + 1):
    n = int(data[i])
    count = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            count += 1 if d * d == n else 2
        d += 1
    print("YES" if count == 2 else "NO")
