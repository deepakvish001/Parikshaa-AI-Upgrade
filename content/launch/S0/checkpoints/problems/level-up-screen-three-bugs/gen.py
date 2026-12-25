import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

names = ['Asha','Ravi','Meera','Kabir','Zoya','Imran','Nisha','Arjun','Tara','Vivek','Sana','Rohit']
if len(A) > 1:
    lv = 99 if A[1] == 'top' else rng.randint(70, 99)
else:
    lv = rng.randint(2, 60)
print(rng.choice(names), lv)
