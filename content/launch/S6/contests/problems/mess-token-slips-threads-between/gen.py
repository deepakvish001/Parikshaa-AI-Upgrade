import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = max(n, min(10**6, 3 * n if n < 100 else 10**6))
values = rng.sample(range(1, top + 1), n)
if kind == "sorted":
    values.sort()
elif kind == "reversed":
    values.sort(reverse=True)
elif kind == "zigzag":
    values.sort()
    order, low, high = [], 0, n - 1
    while low <= high:
        order.append(values[low])
        low += 1
        if low <= high:
            order.append(values[high])
            high -= 1
    values = order
elif kind == "balanced":
    values.sort()
    order, queue, k = [], [(0, n - 1)], 0
    while k < len(queue):
        low, high = queue[k]
        k += 1
        if low <= high:
            mid = (low + high) // 2
            order.append(values[mid])
            queue.append((low, mid - 1))
            queue.append((mid + 1, high))
    values = order
elif kind == "two":
    values.sort()
    mid = n // 2
    below, above = values[:mid][::-1], values[mid + 1:]
    order = [values[mid]]
    for i in range(max(len(below), len(above))):
        order += below[i:i + 1] + above[i:i + 1]
    values = order
elif kind == "nearly":
    values.sort()
    for _ in range(max(1, n // 50)):
        i = rng.randrange(n)
        j = min(n - 1, i + rng.randint(1, 3))
        values[i], values[j] = values[j], values[i]
print(n, q)
print(*values)
for j in range(q):
    if kind in ("sorted", "reversed", "nearly"):
        a, b = values[n - 1 - rng.randrange(min(n, 20))], values[rng.randrange(n) if j % 2 else rng.randrange(min(n, 20))]
    elif kind in ("two", "zigzag"):
        a, b = values[n - 1 - rng.randrange(min(n, 40))], values[n - 1 - rng.randrange(min(n, 40))]
    else:
        a, b = rng.choice(values), rng.choice(values)
    if rng.random() < 0.02:
        b = a
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
