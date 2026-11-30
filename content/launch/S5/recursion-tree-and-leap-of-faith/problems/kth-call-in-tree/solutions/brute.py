import sys

sys.setrecursionlimit(10000)

# Brute force: really make the calls of walk(n), write down each argument as its call
# starts (the preorder list), and read entry k. Only for small n: the list has
# 2 * fib(n + 1) - 1 entries (21891 for n = 20).
cache = {}


def preorder(n):
    if n not in cache:
        order = []

        def walk(m):
            order.append(m)
            if m >= 2:
                walk(m - 1)
                walk(m - 2)

        walk(n)
        cache[n] = order
    return cache[n]


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + 2 * q])
    k = int(data[2 + 2 * q])
    out.append(str(preorder(n)[k - 1]))
print("\n".join(out))
