import sys

# Plainly correct: a plain list, the sum over every i with Python's exact big integers, one mod at the end.
n, s, A, C = map(int, sys.stdin.read().split())
a = []
x = s
for i in range(n):
    x = (A * x + C) % (10 ** 9 + 1)
    a.append(x)
print(sum(a[i] * a[n - 1 - i] for i in range(n)) % (10 ** 9 + 7))
