import sys

# Simplest check: a plain loop from the left, stop at the first match.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
q = int(data[1 + n])
out = []
for x in data[2 + n:2 + n + q]:
    answer = -1
    for i in range(n):
        if int(a[i]) == int(x):
            answer = i
            break
    out.append(str(answer))
print("\n".join(out))
