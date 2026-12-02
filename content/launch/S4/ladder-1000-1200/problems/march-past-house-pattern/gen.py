# Args: seed n k mode. Prints one test: "n k", then a string of n letters from A, J, P.
# Modes:
#   random  - every letter uniform
#   noisy   - the endless line A J P A J P ... laid at a random start, with about 1 letter in 6
#             replaced at random (small answers)
#   shifted - like noisy with less noise, but the line never has A under child 1, so the
#             best group needs a start other than A J P at child 1
#   lastbest- random letters, but the last k children are a clean piece of the line
#   perfect - a clean piece of the line everywhere (the answer is 0)
#   same    - every child wears the same letter
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
pat = "AJP"


def line(start, length):
    return [pat[(start + i) % 3] for i in range(length)]


if mode == "noisy":
    s = line(rng.randint(0, 2), n)
    for i in range(n):
        if rng.randint(1, 6) == 1:
            s[i] = rng.choice(pat)
elif mode == "shifted":
    s = line(rng.randint(1, 2), n)
    for i in range(n):
        if rng.randint(1, 20) == 1:
            s[i] = rng.choice(pat)
elif mode == "lastbest":
    s = [rng.choice(pat) for _ in range(n - k)] + line(rng.randint(0, 2), k)
elif mode == "perfect":
    s = line(rng.randint(0, 2), n)
elif mode == "same":
    s = [rng.choice(pat)] * n
else:
    s = [rng.choice(pat) for _ in range(n)]
print(n, k)
print("".join(s))
