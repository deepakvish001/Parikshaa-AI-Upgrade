# Args: seed lo hi rlo rhi nlo nhi. Prints a room, a guest name of lo..hi characters, and the nights.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, rlo, rhi, nlo, nhi = (int(x) for x in args[:7])
rng = random.Random(seed)
WORDS = ["Asha", "Rani", "Verma", "Gurpreet", "Singh", "Kamla", "Devi", "Mohan", "Lal", "Joshi",
         "Farida", "Begum", "Suresh", "Nair", "K.", "P.", "Bhagwati", "Prasad", "Lata", "Mishra",
         "Iqbal", "Ahmed", "Savitri", "Bai", "Thakur", "Ram", "Kishore", "Meenakshi", "Iyer", "Om",
         "Prakash", "Pandey", "Shanti", "Kumari", "Dev", "Raj", "Bose", "Tara", "Chand", "Rawat"]
target = rng.randint(lo, hi)
name = rng.choice(WORDS)
while True:
    w = rng.choice(WORDS)
    if len(name) + 1 + len(w) > target:
        break
    name = name + " " + w
name = name[:target]
while len(name) < target:
    name = name + rng.choice("aeiou")
print(rng.randint(rlo, rhi))
print(name)
print(rng.randint(nlo, nhi))
