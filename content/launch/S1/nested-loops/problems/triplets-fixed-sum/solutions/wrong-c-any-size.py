import sys

n, s = (int(x) for x in sys.stdin.read().split()[:2])
count = 0
for a in range(1, n + 1):
    for b in range(a + 1, n + 1):
        c = s - a - b
        if 1 <= c <= n:            # forgets c > b: c may be equal to a or b, or smaller than b
            count += 1
print(count)
