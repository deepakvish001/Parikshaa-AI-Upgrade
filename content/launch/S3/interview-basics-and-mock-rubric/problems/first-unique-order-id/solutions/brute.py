import sys

# Plainly correct: after each order, count every id of the prefix from scratch and
# take the first one whose count is 1. O(n^3) in the worst case, only for small tests.
data = sys.stdin.read().split()
n = int(data[0])
ids = data[1:1 + n]
for t in range(1, n + 1):
    prefix = ids[:t]
    ans = "NONE"
    for x in prefix:
        if prefix.count(x) == 1:
            ans = x
            break
    print(ans)
