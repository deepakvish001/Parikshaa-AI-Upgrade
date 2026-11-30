import sys

data = sys.stdin.read().split()
h = int(data[0])
u = int(data[1])
d = int(data[2])
# treats every day as a full day-and-night gain of u - d, even the last one,
# but on the last day the snail climbs u and gets out before it can slip
step = u - d
print((h + step - 1) // step)
