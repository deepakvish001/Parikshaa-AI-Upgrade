# Args: seed n [mode]. Prints one test.
# Modes: random (default, marks 0..100), narrow (marks 0..5), tie (two marks share the top count),
#        zero (mark 0 is the only most common), hundred (mark 100 is the only most common),
#        same (every mark equal).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def build(tops):
    # The marks in tops get k copies each; every other mark gets fewer than k.
    k = max(1, (n + 99) // 101 + 1)
    while k * len(tops) > n:
        k -= 1
    marks = []
    for t in tops:
        marks += [t] * k
    others = [v for v in range(101) if v not in tops]
    room = {v: k - 1 for v in others}
    while len(marks) < n:
        v = rng.choice(others)
        if room[v] > 0:
            room[v] -= 1
            marks.append(v)
    rng.shuffle(marks)
    return marks


if mode == "narrow":
    marks = [rng.randint(0, 5) for _ in range(n)]
elif mode == "tie":
    a = rng.randint(0, 99)
    b = rng.randint(a + 1, 100)
    marks = build([a, b]) if n >= 2 else [a]
elif mode == "zero":
    marks = build([0])
elif mode == "hundred":
    marks = build([100])
elif mode == "same":
    marks = [rng.randint(0, 100)] * n
else:
    marks = [rng.randint(0, 100) for _ in range(n)]
print(n)
print(" ".join(map(str, marks)))
