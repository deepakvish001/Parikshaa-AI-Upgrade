import sys


d = list(map(int, sys.stdin.read().split()))
for b, m in zip(d[1::2], d[2::2]):
    diff = m - b
    if diff == 0:
        print("EXACT")
    else:
        print(("CHANGE" if diff > 0 else "SHORT"), abs(diff))
