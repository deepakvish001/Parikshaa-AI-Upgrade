# Args: seed length [pinlo pinhi]. Prints a city of that many letters on line 1
# (first letter capital) and a PIN code with pinlo <= pin <= pinhi on line 2.
import random
import sys

args = sys.stdin.readline().split()
seed, length = int(args[0]), int(args[1])
lo = int(args[2]) if len(args) > 2 else 100000
hi = int(args[3]) if len(args) > 3 else 999999
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
city = rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(length - 1))
print(city)
print(rng.randint(lo, hi))
