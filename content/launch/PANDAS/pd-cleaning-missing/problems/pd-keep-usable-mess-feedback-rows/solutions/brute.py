import sys


data = sys.stdin.read().split()
at = 1
for _ in range(int(data[0])):
    n = int(data[at])
    at += 1
    kept = []
    for i in range(1, n + 1):
        roll, rating = data[at], data[at + 1]
        at += 3
        if roll != "-" and rating != "-":
            kept.append(i)
    print(len(kept), *kept)
