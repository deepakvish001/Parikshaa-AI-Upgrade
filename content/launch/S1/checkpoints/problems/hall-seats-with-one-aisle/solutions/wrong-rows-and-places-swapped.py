import sys


r, c, k = map(int, sys.stdin.read().split())
for row in range(c):
    for place in range(1, r + 1):
        if place == k:  # viz: seat
            print(".", end="")
        else:
            print("#", end="")
    print()
