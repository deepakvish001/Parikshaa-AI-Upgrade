# Args: seed city_len name_len exact. Prints one form: city, PIN, full name.
# exact = 1: the city and the name have exactly these lengths; exact = 0: any length up to them.
import random
import sys

args = sys.stdin.readline().split()
seed, cl, nl, exact = int(args[0]), int(args[1]), int(args[2]), int(args[3])
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"


def word(n):
    return rng.choice(low).upper() + "".join(rng.choice(low) for _ in range(n - 1))


city_len = cl if exact else rng.randint(1, cl)
name_len = nl if exact else rng.randint(1, nl)
chars = []
for i in range(name_len):
    if 0 < i < name_len - 1 and chars[-1] != " " and rng.random() < 0.22:
        chars.append(" ")
    else:
        chars.append(rng.choice(low))
name = " ".join(w[0].upper() + w[1:] for w in "".join(chars).split(" "))
print(word(city_len))
print(rng.randint(100000, 999999))
print(name)
