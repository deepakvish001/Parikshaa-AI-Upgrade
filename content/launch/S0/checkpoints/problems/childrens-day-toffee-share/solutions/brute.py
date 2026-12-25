import sys


data = sys.stdin.read().split()
t, s = int(data[0]), int(data[1])
each = 0
while t >= s:
    t -= s
    each += 1
print("Each: " + str(each))
print("Left: " + str(t))
