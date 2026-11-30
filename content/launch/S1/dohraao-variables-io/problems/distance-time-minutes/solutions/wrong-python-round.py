import sys

data = sys.stdin.read().split()
d, s = int(data[0]), int(data[1])
print(round(d * 60 / s))     # Python rounds an exact half to the even number: 0.5 becomes 0, 52.5 becomes 52
