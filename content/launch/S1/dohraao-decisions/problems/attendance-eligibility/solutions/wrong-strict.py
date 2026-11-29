import sys

data = sys.stdin.read().split()
a, t, f = int(data[0]), int(data[1]), int(data[2])
# > instead of >=: "at least 75%" includes exactly 75%, but this code says DETAINED there
if a * 100 > 75 * t or (f == 1 and a * 100 > 60 * t):
    print("ALLOWED")
else:
    print("DETAINED")
