import sys
from itertools import permutations

# Brute force: every order of the entries, made unique with a set, then checked.
data = sys.stdin.read().split()
n, c = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
good = []
for order in set(permutations(a)):
    balance = c
    ok = True
    for v in order:
        balance += v
        if balance < 0:
            ok = False
            break
    if ok:
        good.append(order)
good.sort()
print(len(good))
if good:
    print(" ".join(map(str, good[0])))
