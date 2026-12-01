import sys

data = sys.stdin.read().split()
n = int(data[0])
# starts at 0: 0 is even, but there is no house number 0, so every line begins with an extra "0"
line = ""
i = 0
while i <= n:
    if i > 0:
        line = line + " "
    line = line + str(i)
    i = i + 2
print(line)
