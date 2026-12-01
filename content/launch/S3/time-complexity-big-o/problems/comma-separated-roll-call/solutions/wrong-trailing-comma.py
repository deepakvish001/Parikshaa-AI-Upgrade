import sys

# Bug: writes ", " after every number, so the line ends with "n, " instead of "n".
n = int(sys.stdin.read().split()[0])
line = ""
for i in range(1, n + 1):
    line += str(i) + ", "
print(line)
