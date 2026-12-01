import sys

# Counts the misplaced jars and halves the count, as if every swap always sent 2 jars home.
# That is true for 2-way trades, but a 3-way loop (a 2 in zone 1, a 3 in zone 2, a 1 in zone 3)
# has 3 misplaced jars and needs 2 swaps, not 3 // 2 = 1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
want = sorted(a)
misplaced = sum(1 for x, y in zip(a, want) if x != y)
print(misplaced // 2)
