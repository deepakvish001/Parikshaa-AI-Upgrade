import sys
n, s, k = map(int, sys.stdin.read().split())
start = s  # viz: zero
moved = start + k  # viz: move
rest = moved % n  # viz: wrap
seat = rest + 1  # viz: back
print(seat)
