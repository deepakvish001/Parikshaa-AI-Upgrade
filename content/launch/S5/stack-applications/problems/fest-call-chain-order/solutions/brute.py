import sys

# Brute force: the plain recursive call (fine on the small tests where it runs).
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[int(data[i - 1])].append(i)
order = []


def call(v):
    order.append(v)
    for c in sorted(kids[v]):
        call(c)


call(1)
print(" ".join(map(str, order)))
