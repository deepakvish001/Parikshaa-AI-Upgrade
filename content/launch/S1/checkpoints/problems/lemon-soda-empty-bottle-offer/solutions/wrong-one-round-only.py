import sys


n, k = map(int, sys.stdin.read().split())
drunk = n
empty = n
drunk += empty // k
print(drunk)
