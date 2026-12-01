import sys

rings = 0


def new_day():
    global rings
    rings = 0


# Wrong: uses >= so a vehicle at exactly the limit also rings the alarm.
def ring(speed, limit):
    global rings
    if speed >= limit:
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
