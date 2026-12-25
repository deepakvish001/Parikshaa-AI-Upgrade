import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

names = ["Asha","Ravi","Meera","Kabir","Zoya","Imran","Nisha","Arjun","Tara","Vivek","Sana","Rohit"]
big = len(A) > 1
seat = 500 if big and A[1] == 'top' else rng.randint(400 if big else 1, 500 if big else 99)
print(rng.choice(names), seat)
