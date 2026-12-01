import sys

# Plainly correct: try every stretch l..r, keep its total with a running sum as r grows, and add
# every total to the grand sum. Python integers are exact, so the mod is taken once at the end.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
grand = 0
for l in range(n):
    run = 0
    for r in range(l, n):
        run += a[r]
        grand += run
print(grand % (10**9 + 7))
