import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(p):
    return "".join("1" if rng.random() < p else "0" for _ in range(n))
if kind == "mixed":
    bat, ball = word(0.5), word(0.5)
elif kind == "rare":
    bat, ball = word(0.15), word(0.15)
elif kind == "full":
    bat, ball = word(1.0), word(0.5)
    if rng.random() < 0.5:
        bat, ball = ball, bat
elif kind == "nothing":
    bat, ball = word(0.6), "0" * n
    if rng.random() < 0.5:
        bat, ball = ball, bat
elif kind == "same":
    bat = word(0.4)
    ball = bat
elif kind == "opposite":
    bat = word(0.5)
    ball = "".join("1" if c == "0" else "0" for c in bat)
elif kind == "single":
    i = rng.randrange(n)
    bat = "0" * i + "1" + "0" * (n - i - 1)
    ball = bat
else:
    bat, ball = word(0.9), word(0.8)
print(n)
print(bat)
print(ball)
