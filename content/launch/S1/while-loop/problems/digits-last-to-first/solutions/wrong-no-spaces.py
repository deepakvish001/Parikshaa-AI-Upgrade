import sys

n = int(sys.stdin.read().split()[0])
line = str(n % 10)
n = n // 10
while n > 0:
    line = line + str(n % 10)   # forgets the space between digits
    n = n // 10
print(line)
