import sys

# Bug: reads a[a[i]] without % n. When a[i] < i, a[a[i]] was already changed in this pass
# (it holds old + new * n), so a huge number is added and the new value comes out wrong.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
for i in range(n):
    a[i] += a[a[i]] * n
for i in range(n):
    a[i] //= n
sys.stdout.write(" ".join(map(str, a)) + "\n")
