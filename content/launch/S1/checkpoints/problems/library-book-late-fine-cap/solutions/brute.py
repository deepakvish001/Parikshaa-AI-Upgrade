import sys


d, p = map(int, sys.stdin.read().split())
fine = 0
for day in range(1, d + 1):
    if day > 7:
        fine = min(p, fine + 3)
print(fine)
