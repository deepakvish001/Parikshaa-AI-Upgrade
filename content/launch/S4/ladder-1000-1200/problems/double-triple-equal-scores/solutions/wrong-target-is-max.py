import sys

# Mistake: assumes the common score must be the largest score. Then 2 and 3 look impossible
# (2 cannot become 3), although both can become 6.
data = sys.stdin.buffer.read().split()
n = int(data[0])
x = [int(v) for v in data[1:1 + n]]
top = max(x)
runs = 0
for v in x:
    if top % v != 0:
        print(-1)
        sys.exit(0)
    q = top // v
    while q % 2 == 0:
        q //= 2
        runs += 1
    while q % 3 == 0:
        q //= 3
        runs += 1
    if q != 1:
        print(-1)
        sys.exit(0)
print(runs)
