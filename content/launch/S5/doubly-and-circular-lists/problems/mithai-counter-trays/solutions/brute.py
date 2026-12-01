import sys

# Brute force: a dictionary key -> [value, class, last use time]. On eviction, scan all
# trays for the smallest last-use time among class 1, or among class 2 if there is no class 1.
data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
trays = {}
clock = 0
out = []
pos = 2
for _ in range(q):
    clock += 1
    if data[pos] == "get":
        key = int(data[pos + 1])
        pos += 2
        if key in trays:
            trays[key][2] = clock
            out.append(str(trays[key][0]))
        else:
            out.append("-1")
    else:
        key, value, cls = int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        if key not in trays and len(trays) == cap:
            ones = [k for k in trays if trays[k][1] == 1]
            pool = ones if ones else list(trays)
            victim = min(pool, key=lambda k: trays[k][2])
            del trays[victim]
        trays[key] = [value, cls, clock]
print("\n".join(out))
