import sys

# Plainly correct: a second list, b[i] = a[a[i]].
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
b = [a[a[i]] for i in range(n)]
print(" ".join(map(str, b)))
