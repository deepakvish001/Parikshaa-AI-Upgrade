import random
import sys

# Args: seed, then either the random shape (n, x, top, step) or a mode name:
#   back: a tiny amount with only large notes, so many notes move both ways
#   none: all notes share a divisor that the amount does not have
#   near: the amount is just below a multiple of the largest note
#   greedy: taking the largest note first is not the best
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "back":
        a = rng.randint(90, 99)
        print(2, rng.randint(1, 4))
        print(a, a + 1)
    elif mode == "none":
        g = rng.randint(2, 5)
        print(20, g * rng.randint(100, 900) + 1)
        print(*[g * v for v in rng.sample(range(1, 100 // g + 1), 20)])
    elif mode == "near":
        print(3, 100 * rng.randint(50, 99) - 1)
        print(100, rng.randint(61, 70), rng.randint(31, 45))
    elif mode == "greedy":
        a = rng.randint(30, 45)
        print(3, a * rng.randint(100, 200))
        print(a + rng.randint(1, 5) + 40, a, 1)
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, x, top, step = A[1], A[2], A[3], A[4]
print(n, x)
print(*[step * v for v in rng.sample(range(1, top // step + 1), n)])
