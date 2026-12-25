import sys


r, c, k = map(int, sys.stdin.read().split())
for row in range(r):
    for place in range(1, c + 1):
        if place - 1 == k:  # viz: seat
            print(".", end="")
        else:
            print("#", end="")
    print()
