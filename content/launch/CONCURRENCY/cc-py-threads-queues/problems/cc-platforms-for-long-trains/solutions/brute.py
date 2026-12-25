import sys

data = sys.stdin.read().split()
free = int(data[0])
waiting = []
inside = {}
n = 0
for p in range(2, len(data), 2):
    op = data[p]
    x = int(data[p + 1])
    got = []
    if op == "d":
        if x in inside:
            free += inside.pop(x)
    else:
        n += 1
        if op == "a":
            waiting.append((n, x))
        elif not waiting and x <= free:
            free -= x
            inside[n] = x
            got.append(n)
    while waiting and waiting[0][1] <= free:
        i, w = waiting.pop(0)
        free -= w
        inside[i] = w
        got.append(i)
    print(" ".join(map(str, got)) or "-", "|", len(waiting))
