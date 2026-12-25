import sys


data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
used = set()
total = 0
for i in range(n):
    a, b, w = data[2 + 3 * i:5 + 3 * i]
    if a not in used:
        used.add(a)
    elif b not in used:
        used.add(b)
        total += w
    else:
        print(-1)
        break
else:
    print(total)
