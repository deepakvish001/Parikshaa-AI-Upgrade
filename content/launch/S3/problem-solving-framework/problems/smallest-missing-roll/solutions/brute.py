import sys

# Plainly correct: put every roll in a set, then try 1, 2, 3, ... until one is missing.
data = sys.stdin.read().split()
n = int(data[0])
present = set(int(x) for x in data[1:1 + n])
c = 1
while c in present:
    c += 1
print(c)
