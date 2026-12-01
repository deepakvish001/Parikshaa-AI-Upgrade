# Args: seed n mode. Prints one test. Times are written without leading zeros, like 9:5:0.
# Modes:
#   small  - hours, minutes and seconds from a few values (0, 1, 9, 10, 23 / 0, 5, 9, 10, 59): many ties
#   random - any time of the day
#   digits - hours 1..19 and minutes 1..59 mixing 1 and 2 digits: sorting the raw text goes wrong often
#   same   - only 4 different times: long runs of equal times
#   late   - only times after 20:00:00 and before 2:00:00
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
pool = [(rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 59)) for _ in range(4)]


def time():
    if mode == "small":
        return rng.choice([0, 1, 9, 10, 23]), rng.choice([0, 5, 9, 10, 59]), rng.choice([0, 5, 9, 10, 59])
    if mode == "digits":
        return rng.randint(1, 19), rng.randint(1, 59), rng.randint(0, 59)
    if mode == "same":
        return rng.choice(pool)
    if mode == "late":
        return rng.choice([20, 21, 22, 23, 0, 1]), rng.randint(0, 59), rng.randint(0, 59)
    return rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 59)


lines = [str(n)]
for _ in range(n):
    h, m, s = time()
    lines.append(f"{h}:{m}:{s}")
print("\n".join(lines))
