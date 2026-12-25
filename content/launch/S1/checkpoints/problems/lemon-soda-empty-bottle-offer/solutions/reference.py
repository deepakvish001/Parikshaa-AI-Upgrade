import sys


n, k = map(int, sys.stdin.read().split())
drunk = n
empty = n
while empty >= k:
    empty = empty - k + 1  # viz: swap
    drunk += 1
print(drunk)
