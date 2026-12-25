import sys


n, k = map(int, sys.stdin.read().split())
full, empty, drunk = n, 0, 0
while full:
    full -= 1
    drunk += 1
    empty += 1
    if empty == k:
        empty = 0
        full += 1
print(drunk)
