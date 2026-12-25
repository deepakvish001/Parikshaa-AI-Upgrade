# Args: seed n k mode. Prints one test: "n k", then the lamp string of n characters 0/1.
# k = 0 means: pick k at random in 1..n.
# The answer is unique (each window is pressed 0 or 1 times), so "solvable" tests are made by
# starting from all lamps on and pressing a random set of windows; the answer is that set's size.
# mode:
#   rand     - every lamp random 0/1 (almost always -1 for k > 1)
#   solv     - all on, then each window pressed with chance 1/2 (the most presses)
#   sparse   - all on, then each window pressed with chance 1/50
#   tailfail - like solv, then the last lamp is flipped: impossible, found only at the very end
#   ones     - every lamp on (answer 0)
#   zeros    - every lamp off
#   alt      - 0101... from the left
#   block    - all on except one block of k off lamps somewhere (answer 1)
#   every    - all on, then every window is pressed (answer n - k + 1)
#   endfit   - all on except the last k lamps (answer 1: the press ends exactly at lamp n)
#   oneshort - all on except the last k - 1 lamps (answer -1: the press is 1 lamp too long;
#              with k = 1 nothing is off)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)


def press_set(chance):
    lamp = [1] * n
    diff = [0] * (n + 1)
    for st in range(n - k + 1):
        if rng.random() < chance:
            diff[st] ^= 1
            diff[st + k] ^= 1
    cur = 0
    for i in range(n):
        cur ^= diff[i]
        lamp[i] ^= cur
    return lamp


if mode == "rand":
    lamp = [rng.randint(0, 1) for _ in range(n)]
elif mode == "solv":
    lamp = press_set(0.5)
elif mode == "sparse":
    lamp = press_set(0.02)
elif mode == "tailfail":
    lamp = press_set(0.5)
    lamp[n - 1] ^= 1
elif mode == "ones":
    lamp = [1] * n
elif mode == "zeros":
    lamp = [0] * n
elif mode == "alt":
    lamp = [i % 2 for i in range(n)]
elif mode == "block":
    lamp = [1] * n
    st = rng.randint(0, n - k)
    for i in range(st, st + k):
        lamp[i] = 0
elif mode == "every":
    lamp = press_set(1.0)
elif mode == "endfit":
    lamp = [1] * (n - k) + [0] * k
elif mode == "oneshort":
    lamp = [1] * (n - k + 1) + [0] * (k - 1)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + "".join(map(str, lamp)) + "\n")
