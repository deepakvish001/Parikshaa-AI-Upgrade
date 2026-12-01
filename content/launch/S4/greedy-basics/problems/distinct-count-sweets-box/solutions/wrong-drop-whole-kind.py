import sys

# Tempting greedy: when a count is already taken, throw that whole kind out of the box. On 5 5 it
# removes 5 sweets, but taking 1 laddoo out (5 and 4) is enough.
data = sys.stdin.read().split()
n = int(data[0])
c = [int(x) for x in data[1:1 + n]]
used = set()
removed = 0
for x in c:
    if x in used:
        removed += x
    else:
        used.add(x)
print(removed)
