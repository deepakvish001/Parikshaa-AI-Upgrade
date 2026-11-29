import sys

rings = 0


def new_day():
    global rings
    rings = 0


# Wrong: no "global rings" line. Because the function assigns to rings, Python treats
# rings as a new local variable, and rings += 1 reads it before it has a value:
# UnboundLocalError.
def ring(speed, limit):
    if speed > limit:
        rings += 1


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, limit = int(data[pos]), int(data[pos + 1])
    pos += 2
    new_day()
    for i in range(n):
        ring(int(data[pos + i]), limit)
    pos += n
    out.append(str(rings))
print("\n".join(out))
