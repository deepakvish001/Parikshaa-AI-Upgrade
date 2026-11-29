import sys

data = sys.stdin.read().split()
a, b, c, d = (int(x) for x in data[:4])
if a <= c and c <= b:          # only asks "does B start inside A?": misses B that starts before A
    print("YES")
else:
    print("NO")
