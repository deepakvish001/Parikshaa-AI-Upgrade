import sys


n = int(sys.stdin.read())
out = []
for i in range(n + 1):
    out.append(bin(i).count("1"))
print(*out)
