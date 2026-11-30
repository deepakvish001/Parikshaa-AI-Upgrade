import sys

data = sys.stdin.read().split()   # splits the name into words too
r = data[0]
name = data[1]                    # only the first word of the name
n = data[-1]
print("Room " + r + ": " + name + " for " + n + " nights")
