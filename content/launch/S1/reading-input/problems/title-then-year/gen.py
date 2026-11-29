# Args: seed lo hi ylo yhi. Prints a title of lo..hi characters and a year from ylo to yhi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, ylo, yhi = (int(x) for x in args[:5])
rng = random.Random(seed)
WORDS = ["Barish", "Ki", "Ek", "Raat", "Mela", "Sapne", "Dosti", "Safar", "Chand", "Sitare", "Gaon",
         "Shehar", "Express", "Diwali", "Raja", "Rani", "Mitti", "Aasman", "Dil", "Naya", "Sadak",
         "Kahani", "Ghar", "Cycle", "Yaari", "Pehli", "Aakhri", "Toofan", "Sona", "Kanpur", "Patna",
         "Part", "2", "3", "Mr.", "Bhola's", "Return", "Chai", "Pe", "Mumbai", "Local", "Dhoop"]
target = rng.randint(lo, hi)
title = rng.choice(WORDS)
while True:
    w = rng.choice(WORDS)
    if len(title) + 1 + len(w) > target:
        break
    title = title + " " + w
title = title[:target]
while len(title) < target:
    title = title + rng.choice("aeiou")
if len(title) < lo:
    title = title + "a" * (lo - len(title))
print(title)
print(rng.randint(ylo, yhi))
