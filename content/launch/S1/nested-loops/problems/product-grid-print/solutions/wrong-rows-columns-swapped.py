import sys

data = sys.stdin.read().split()
n = int(data[0])
m = int(data[1])
for i in range(1, m + 1):          # the outer loop runs m times: m rows instead of n
    line = ""
    for j in range(1, n + 1):      # and n columns instead of m
        if j > 1:
            line += " "
        line += str(i * j)
    print(line)
