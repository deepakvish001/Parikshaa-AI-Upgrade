import sys


a, b = map(int, sys.stdin.read().split())
sixes = [a, b].count(6)
print("STAR" if sixes == 1 or sum([a, b]) == 7 else "NO")
