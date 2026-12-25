import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def mix(s):
    return "".join(c.upper() if rng.random() < 0.5 else c for c in s)
def long_name(i):
    tail = ""
    for _ in range(4):
        tail += chr(97 + i % 26)
        i //= 26
    return "stationrd" + tail
print(q)
if kind == "onehouse":
    for i in range(q):
        if i < q * 3 // 4:
            print(1, long_name(i), 7)
        else:
            print(rng.choice([2, 3]), mix(long_name(rng.randrange(q * 3 // 4))), 7)
else:
    names = {"one": ["mg"], "few": ["mg", "lake", "fort"], "near": ["a", "aa", "ab", "ba", "b"]}.get(kind)
    if names is None:
        names = ["".join(rng.choice("abcdefghij") for _ in range(rng.randint(1, 14))) for _ in range(q // 4 + 3)]
    houses = [1, 2, 10**9] if kind in ("one", "few", "near") else [1, 2, 3, 4, 5, 6, 100, 10**9]
    for i in range(q):
        print(rng.choice([1, 1, 1, 2, 3]), mix(rng.choice(names)), rng.choice(houses))
