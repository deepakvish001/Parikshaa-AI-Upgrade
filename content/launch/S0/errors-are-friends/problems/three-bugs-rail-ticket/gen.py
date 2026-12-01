# Args: seed length tmin tmax. Prints a name of that length (first letter capital), a train number and a coach.
import random
import sys

args = sys.stdin.readline().split()
seed, length, tmin, tmax = (int(x) for x in args[:4])
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(length - 1))
coach = rng.choice(low.upper()) + rng.choice("0123456789")
print(name, rng.randint(tmin, tmax), coach)
