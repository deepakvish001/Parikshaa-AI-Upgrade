# Args: seed [mode]. Prints "h1 m1 h2 m2" with hours 0..23 and minutes 0..59.
# Modes: any (default), overnight (end earlier than start), samehour (h1 == h2, any minutes),
#        equal (end equal to start).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
while True:
    h1, m1, h2, m2 = rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 23), rng.randint(0, 59)
    if mode == "samehour":
        h2 = h1
    if mode == "equal":
        h2, m2 = h1, m1
    if mode == "overnight" and h2 * 60 + m2 >= h1 * 60 + m1:
        continue
    break
print(h1, m1, h2, m2)
