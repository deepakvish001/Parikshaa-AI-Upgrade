# Args: seed lo hi clo chi flo fhi. Prints "f c", a name of lo..hi characters, and a village.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, clo, chi, flo, fhi = (int(x) for x in args[:7])
rng = random.Random(seed)
WORDS = ["Ramesh", "Chandra", "Yadav", "Sushila", "Devi", "Jagdish", "Prasad", "Mahto", "Kamli",
         "Bai", "Harish", "Kumar", "Oraon", "Phoolmati", "Singh", "Baldev", "Gond", "Rukmini",
         "Murmu", "Abdul", "Rashid", "Ansari", "Gita", "Kol", "Mangal", "Das", "Sita", "Ram",
         "Tirkey", "Bhuri", "Meena", "Lakhan", "Lal", "Paswan", "Champa", "Rawat", "Hari", "Om"]
VILLAGES = ["Belaganj", "Khairi", "Rampur", "Sonbarsa", "Dhanaura", "Chakia", "Pipra", "Barhi",
            "Jamtara", "Kusumi", "Lalpur", "Amarpatan", "Bisrampur", "Khajuri", "Sarai", "Nagri"]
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
print(rng.randint(flo, fhi), rng.randint(clo, chi))
print(name)
print(rng.choice(VILLAGES))
