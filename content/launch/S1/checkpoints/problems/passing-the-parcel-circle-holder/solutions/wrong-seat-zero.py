import sys
n, s, k = map(int, sys.stdin.read().split())
start = s - 1  # viz: zero
moved = start + k  # viz: move
rest = moved % n  # viz: wrap
seat = (s + k) % n  # viz: back
print(seat)
