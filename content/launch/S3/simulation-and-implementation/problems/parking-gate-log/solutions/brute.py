import sys

# Plainly correct and slow: keep the parked cars in a set and the waiting cars in a
# Python list; a car that gives up is removed from the list at once with list.remove.
data = sys.stdin.read().split()
c, q = int(data[0]), int(data[1])
pos = 2
parked = set()
waiting = []
got = {}
cars = 0
for _ in range(q):
    if data[pos] == "A":
        t = int(data[pos + 1])
        pos += 2
        cars += 1
        got[cars] = -1
        if len(parked) < c:
            parked.add(cars)
            got[cars] = t
        else:
            waiting.append(cars)
    else:
        x, t = int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        if x in waiting:
            waiting.remove(x)
        else:
            parked.remove(x)
            if waiting:
                y = waiting.pop(0)
                parked.add(y)
                got[y] = t
print("\n".join(str(got[x]) for x in range(1, cars + 1)))
