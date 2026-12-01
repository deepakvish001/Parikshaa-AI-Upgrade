# Args: seed t mode. Prints one test: t, then t lines "N k" with N a positive number
# without leading zeros (written as text) and k equal to 3 or 9.
# Modes:
#   small - 1 to 30 digits (the brute converts them to integers)
#   short - 1 to 18 digits: fits in a long long
#   mid   - 19 to 60 digits: too long for a long long
#   huge  - t numbers sharing about 10^5 digits in all (t = 1 gives 1 number of 99990 digits)
#   py    - numbers of 4301 to 9000 digits: too long for Python's int() by default
#   nines - every digit 9
#   pow   - a 1 followed by zeros (remainder 1)
#   many  - t numbers of 1 to 9 digits
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 99990


def number(length):
    return str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(length - 1))


rows = []
for i in range(t):
    k = rng.choice([3, 9])
    if mode == "small":
        s = number(rng.randint(1, 30))
    elif mode == "short":
        s = number(rng.randint(1, 18))
    elif mode == "mid":
        s = number(rng.randint(19, 60))
    elif mode == "huge":
        s = number(BUDGET // t)
    elif mode == "py":
        s = number(rng.randint(4301, min(9000, BUDGET // t)))
    elif mode == "nines":
        s = "9" * max(1, BUDGET // t)
    elif mode == "pow":
        s = "1" + "0" * (max(1, BUDGET // t) - 1)
    else:  # many
        s = number(rng.randint(1, 9))
    rows.append(f"{s} {k}")
print(str(t) + "\n" + "\n".join(rows))
