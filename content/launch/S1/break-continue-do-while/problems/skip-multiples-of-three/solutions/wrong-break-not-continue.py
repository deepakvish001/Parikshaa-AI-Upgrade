import sys

n = int(sys.stdin.read().split()[0])
parts = []
for i in range(1, n + 1):
    if i % 3 == 0:
        break                 # break ends the whole loop, not just this chair
    parts.append(str(i))
print(" ".join(parts))
