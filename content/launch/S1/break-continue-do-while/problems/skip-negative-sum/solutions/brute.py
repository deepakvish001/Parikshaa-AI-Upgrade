# Builds the list of entries, keeps the ones that are not negative with a filter,
# and lets sum() and len() do the work. No loop with continue at all.
import sys

data = sys.stdin.read().split()
n = int(data[0])
entries = [int(t) for t in data[1:1 + n]]
kept = [x for x in entries if x >= 0]
print(sum(kept), len(kept))
