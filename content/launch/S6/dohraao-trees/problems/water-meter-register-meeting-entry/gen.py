import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n q kind. kind: random, sorted, zigzag (register order); and for the anti group:
#   falling    register added from largest to smallest, questions among the smallest numbers
#   zig        register added largest, smallest, next largest, ... (a very deep zigzag tree)
#   same       random register, every question asks a number with itself
#   close      random register, a and b are neighbours in size, so one of them is often the answer
n, q, kind = A[1], A[2], A[3]
if kind in ("falling", "zig", "same", "close"):
    top = 10**8 if n <= 50000 else 10**5
    register = rng.sample(range(1, top + 1), n)
    ordered = sorted(register)
    if kind == "falling":
        register = ordered[::-1]
    elif kind == "zig":
        register = [ordered[i // 2] if i % 2 else ordered[n - 1 - i // 2] for i in range(n)]
    print(n, q)
    print(*register)
    for _ in range(q):
        if kind == "falling":
            a, b = rng.choice(ordered[:100]), rng.choice(ordered[:100])
        elif kind == "zig":
            mid = n // 2
            a, b = rng.choice(ordered[mid - 60:mid + 60]), rng.choice(ordered[mid - 60:mid + 60])
        elif kind == "same":
            a = b = rng.choice(register)
        else:
            i = rng.randrange(n - 1)
            a, b = ordered[i], ordered[i + 1]
            if rng.random() < 0.5:
                a, b = b, a
        print(a, b)
    sys.exit(0)
top = 100 if n <= 100 else 10**8 if n <= 50000 else 10**5
register = rng.sample(range(1, top + 1), n)
if kind == "sorted":
    register.sort()
elif kind == "zigzag":
    register.sort()
    register = [register.pop(0 if i % 2 else -1) for i in range(len(register))] if n <= 1000 else register[::-1]
print(n, q)
print(*register)
ordered = sorted(register)
for _ in range(q):
    if kind == "sorted" and n > 1000:
        a, b = rng.choice(ordered[-100:]), rng.choice(ordered[-100:])
    else:
        a, b = rng.choice(register), rng.choice(register)
    print(a, b)
