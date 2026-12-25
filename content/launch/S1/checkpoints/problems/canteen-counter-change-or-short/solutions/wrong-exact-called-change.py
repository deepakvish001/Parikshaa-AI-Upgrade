import sys


data = iter(map(int, sys.stdin.read().split()))
t = next(data)
for _ in range(t):
    b = next(data)
    m = next(data)
    if m >= b:  # viz: pay
        print("CHANGE", m - b)
    elif m < b:
        print("SHORT", b - m)
    else:
        print("EXACT")
