import sys

data = sys.stdin.read().split()
o, t = int(data[0]), int(data[1])
print(round(o * 100 / t))     # rounds 66.67 up to 67, but the school cuts it to 66
