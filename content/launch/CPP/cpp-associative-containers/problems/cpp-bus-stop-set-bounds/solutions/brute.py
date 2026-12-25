import sys

data = list(map(int, sys.stdin.read().split()))
stops = []
for i in range(data[0]):
    t, x = data[1 + 2 * i], data[2 + 2 * i]
    if t == 1:
        if x not in stops:
            stops.append(x)
    elif t == 2:
        if x in stops:
            stops.remove(x)
    else:
        here = [s for s in stops if s >= x]
        more = [s for s in stops if s > x]
        less = [s for s in stops if s < x]
        print(min(here) if here else -1, min(more) if more else -1, max(less) if less else -1)
print(len(stops))
