import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
size = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
for _ in range(q):
    year = rng.randint(1900, 2100)
    if kind == "century":
        year = rng.choice([1900, 2000, 2100, 2024, 2023])
    month = rng.randint(1, 12)
    if kind == "century":
        month = 2
    if kind == "newyear":
        month = 12
    leap = year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)
    last = size[month - 1] + (1 if month == 2 and leap else 0)
    day = rng.randint(1, last)
    if kind != "mix":
        day = rng.randint(last - 3, last)
    print(day, month, year)
