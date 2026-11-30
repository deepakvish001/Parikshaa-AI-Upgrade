import sys

data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
for i in range(1, r + 1):
    for j in range(1, c + 1):
        print("*", end="")         # no border test at all: the inside is filled with stars too
    print()
