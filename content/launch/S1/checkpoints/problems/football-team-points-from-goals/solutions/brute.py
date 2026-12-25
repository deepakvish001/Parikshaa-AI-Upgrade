import sys


d = list(map(int, sys.stdin.read().split()))
pairs = list(zip(d[1::2], d[2::2]))
wins = len([1 for x, y in pairs if x > y])
draws = len([1 for x, y in pairs if x == y])
print(3 * wins + draws)
