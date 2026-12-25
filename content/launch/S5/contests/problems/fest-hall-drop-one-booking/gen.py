import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
T = 10**9
books = []
def put(a, b):
    a = max(0, min(a, T - 1))
    b = max(a + 1, min(b, T))
    books.append((a, b))
if kind == "small":
    T = rng.randint(5, 30)
    for _ in range(n):
        a = rng.randint(0, T - 1)
        put(a, a + rng.randint(1, 6))
elif kind == "wide":
    T = rng.randint(10, 60)
    for _ in range(n):
        a = rng.randint(0, T - 1)
        put(a, rng.randint(a + 1, T))
elif kind == "cover":
    T = 100 if n <= 60 else 10**9
    step = T // (n + 1)
    put(0, T - rng.randint(0, step))
    for i in range(1, n):
        put(i * step, i * step + max(1, rng.randint(1, max(1, step // 2))))
elif kind == "same":
    T = 40
    a = rng.randint(2, 10)
    b = a + rng.randint(3, 10)
    books = [(a, b)] * n
elif kind == "tight":
    step = 5 if n <= 60 else 10**9 // n
    T = step * n
    for i in range(n):
        put(i * step, (i + 1) * step)
elif kind == "equalgaps":
    step = 10 if n <= 60 else 10**9 // (n + 1)
    T = step * n
    for i in range(n):
        put(i * step, i * step + step // 2)
elif kind == "chain":
    step = T // (n + 2)
    for i in range(n):
        put(i * step, (i + 1) * step + step // 3)
elif kind == "random":
    for _ in range(n):
        a = rng.randint(0, T - 2)
        put(a, a + rng.randint(1, max(2, T // n)))
else:
    step = T // (n + 2)
    put(1, T - step * 3)
    for i in range(1, n - 1):
        put(i * step, i * step + 1)
    put(T - step, T - step + 1)
rng.shuffle(books)
print(len(books), T)
for a, b in books:
    print(a, b)
