# Args: seed lo hi mlo mhi. Prints a name of lo..hi characters and 3 marks from mlo to mhi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, mlo, mhi = (int(x) for x in args[:5])
rng = random.Random(seed)
WORDS = ["Ritu", "Kumari", "Arif", "Khan", "Mohd.", "Sneha", "Yadav", "Pooja", "Jha", "Ankit",
         "Raj", "Sinha", "Nisha", "Paswan", "Sunil", "Mahto", "Rekha", "Devi", "Vikas", "Ojha",
         "Shabnam", "Parveen", "Rohit", "Mandal", "Kajal", "Thakur", "Deepak", "Ram", "Soni", "Bharti",
         "Anjali", "Choudhary", "Amit", "Kr.", "Gupta", "Laxmi", "Priya", "Ranjan", "Tanvi", "Mehta"]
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
print(name)
for _ in range(3):
    print(rng.randint(mlo, mhi))
