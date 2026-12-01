import sys

# Brute force: write down the size of every neighbour change in a list, then take the biggest one.
data = sys.stdin.read().split()
n = int(data[0])
pos = [int(x) for x in data[1:1 + n]]
jumps = []
for i in range(1, n):
    jumps.append(abs(pos[i] - pos[i - 1]))
print(max(jumps))
