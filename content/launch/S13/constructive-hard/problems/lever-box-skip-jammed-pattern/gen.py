import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
odd = lambda x: bin(x).count("1") % 2
while True:
    a, b, f = rng.sample(range(2**n), 3)
    if kind == "any":
        break
    if kind == "badstart":
        if odd(a) == odd(f) != odd(b):
            break
        continue
    if kind == "badend":
        if odd(b) == odd(f) != odd(a):
            break
        continue
    if kind == "near":
        # the ends are two flips apart and f lies between them
        i, j = rng.sample(range(n), 2)
        b = a ^ (1 << i) ^ (1 << j)
        f = a ^ (1 << i)
    elif kind == "farjam":
        # f is the opposite of the start or next to it
        f = a ^ (2**n - 1) if n % 2 else a ^ (2**n - 1) ^ (1 << rng.randrange(n))
        if f == b:
            continue
    elif kind == "lowbits":
        # the ends differ only in the two lowest levers
        b = a ^ 3
    elif kind == "highbits":
        b = a ^ (3 << (n - 2))
    if odd(a) != odd(f) != odd(b):
        break
print(n, a, b, f)
