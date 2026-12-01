# Reads the input line by line: for each day it turns the whole line of amounts into a list
# and lets sum() add it. Simple, but it keeps a full list for every day.
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
for c in range(t):
    n = int(lines[1 + 2 * c])
    amounts = [int(p) for p in lines[2 + 2 * c].split()]
    assert len(amounts) == n
    print(sum(amounts))
