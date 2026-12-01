import sys

# Plainly correct: try every number from the smallest ticket to the largest and keep the ones no ticket has.
data = sys.stdin.read().split()
n = int(data[0])
t = [int(x) for x in data[1:1 + n]]
have = set(t)
miss = [x for x in range(min(t), max(t) + 1) if x not in have]
print(" ".join(map(str, miss)) if miss else "NONE")
