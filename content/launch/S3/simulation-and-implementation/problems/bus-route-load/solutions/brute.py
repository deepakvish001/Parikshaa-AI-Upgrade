import sys

# Plainly correct, straight from the statement with Python's unbounded integers:
# first the d people get off; then if everybody fits, everybody boards, otherwise
# exactly the free seats are filled and the rest wait. The load is checked after each stop.
data = sys.stdin.read().split()
n, cap = int(data[0]), int(data[1])
load = 0
loads = [0]
waits = []
for i in range(n):
    d, u = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    assert 0 <= d <= load
    load = load - d
    free_seats = cap - load
    if u <= free_seats:
        load = load + u
        waits.append(0)
    else:
        load = cap
        waits.append(u - free_seats)
    assert 0 <= load <= cap
    loads.append(load)
print(" ".join(str(w) for w in waits))
print(max(loads))
