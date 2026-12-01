import sys

# Brute force: add ", " after every value, then cut the last two characters off.
data = sys.stdin.read().split()
n = int(data[0])
r = ""
for x in data[1:1 + n]:
    r += str(int(x)) + ", "
print(r[:-2])
