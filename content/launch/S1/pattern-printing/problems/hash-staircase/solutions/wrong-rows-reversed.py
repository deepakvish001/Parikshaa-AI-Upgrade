import sys

n = int(sys.stdin.read().split()[0])
for i in range(n, 0, -1):          # counts the rows down: the longest row comes first
    for j in range(1, i + 1):
        print("#", end="")
    print()
