import sys

# Brute force: add 1, 2, ..., n with a plain loop. Used only to check the answers.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    total = 0
    for i in range(1, n + 1):
        total += i
    out.append(str(total))
print("\n".join(out))
