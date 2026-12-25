# Wrong (too slow): makes every arrangement of the digits and keeps the smallest one above n.
from itertools import permutations

for _ in range(int(input())):
    s = input().strip()
    best = -1
    for p in permutations(s):
        v = int("".join(p))
        if v > int(s) and (best == -1 or v < best):
            best = v
    print(best)
