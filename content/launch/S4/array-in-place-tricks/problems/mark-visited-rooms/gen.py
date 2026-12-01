# Args: seed n mode. Prints one test: "n", then the n notes (note[r] is the room named in room r).
# Size: n up to 10^5 and every note up to 6 characters plus a space: at most 7 * 10^5 bytes.
# Modes:
#   random   - every note uniform in 1..n
#   perm     - the notes are a permutation: the walk comes back to room 1
#   self     - like random, but room 1's note names room 1
#   chain    - 1 -> 2 -> ... -> n, and room n names a random room (the walk visits every room)
#   lastself - 1 -> 2 -> ... -> n -> n: n rooms, and the repeated room is n
#   tail     - a path of about n / 2 rooms from room 1 leads into a cycle of about n / 2 rooms;
#              the other rooms are shuffled into the path and cycle
#   small    - random, but every note is in 1..5, so the walk is short
#   loop2    - room 1 -> some room x -> room 1 (unless n = 1): a cycle of 2 back to the start
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

note = [0] * (n + 1)
if mode == "perm":
    p = list(range(1, n + 1))
    rng.shuffle(p)
    for r in range(1, n + 1):
        note[r] = p[r - 1]
elif mode in ("chain", "lastself"):
    order = [1] + rng.sample(range(2, n + 1), n - 1)
    for i in range(n - 1):
        note[order[i]] = order[i + 1]
    note[order[-1]] = order[-1] if mode == "lastself" else rng.randint(1, n)
elif mode == "tail":
    order = [1] + rng.sample(range(2, n + 1), n - 1)
    t = max(1, n // 2)
    for i in range(n - 1):
        note[order[i]] = order[i + 1]
    note[order[-1]] = order[t] if t < n else order[-1]
elif mode == "small":
    for r in range(1, n + 1):
        note[r] = rng.randint(1, min(n, 5))
elif mode == "loop2":
    for r in range(1, n + 1):
        note[r] = rng.randint(1, n)
    if n > 1:
        x = rng.randint(2, n)
        note[1] = x
        note[x] = 1
    else:
        note[1] = 1
else:
    for r in range(1, n + 1):
        note[r] = rng.randint(1, n)
    if mode == "self":
        note[1] = 1
print(n)
print(" ".join(map(str, note[1:])))
