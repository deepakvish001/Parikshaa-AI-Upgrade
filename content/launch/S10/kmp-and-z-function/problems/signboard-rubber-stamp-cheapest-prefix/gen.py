import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, a, b, kind = A[1], A[2], A[3], A[4]
def rand(size, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "rand":
    s = rand(n)
elif kind == "same":
    s = "a" * n
elif kind == "per":
    block = rand(rng.randint(1, max(1, min(6, n))))
    s = (block * n)[:n]
elif kind == "planted":
    head = rand(rng.randint(2, max(2, min(8, n))), "abc")
    s = head
    while len(s) < n:
        roll = rng.randint(0, 3)
        if roll == 0:
            s += rand(rng.randint(1, 3), "abcd")
        elif roll == 1:
            s += head[:rng.randint(1, len(head))]
        else:
            s += head
    s = s[:n]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    s = y[:n]
elif kind == "tail":
    head = rand(3, "abc")
    cut = n // 2
    s = (head * n)[:cut] + "z" * (n - cut)
else:
    s = ("a" * (n // 2) + "b" + "a" * n)[:n]
print(n, a, b)
print(s)
