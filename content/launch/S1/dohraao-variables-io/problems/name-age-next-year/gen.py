# Args: seed lo hi alo ahi. Prints a full name of lo..hi characters (words joined by single spaces)
# and an age from alo to ahi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, alo, ahi = (int(x) for x in args[:5])
rng = random.Random(seed)
WORDS = ["Ammini", "Joseph", "Tess", "Anil", "Kumar", "Lakshmi", "Nair", "Mary", "Ann", "Thomas", "Rosa",
         "Biju", "K.", "P.", "Varghese", "Deepa", "Menon", "Shibu", "Raj", "Fathima", "Beevi", "Arjun",
         "Das", "Sreeja", "Mohan", "Elsy", "D'Cruz", "Mary-Ann", "Unni", "Krishnan", "Jaya", "Pillai"]
target = rng.randint(lo, hi)
name = rng.choice(WORDS)
while True:
    w = rng.choice(WORDS)
    if len(name) + 1 + len(w) > target:
        break
    name = name + " " + w
name = name[:target].rstrip(" ")
while len(name) < target:
    name = name + rng.choice("aeiou")
print(name)
print(rng.randint(alo, ahi))
