import sys

data = sys.stdin.read().split()
g = int(data[0])
is_open = [False] * (g + 1)
waiting = [0] * (g + 1)
for i in range(2, len(data), 2):
    op = data[i]
    x = int(data[i + 1])
    through = 0
    if op == "a":
        if is_open[x]:
            through = 1
        else:
            waiting[x] += 1
    elif op == "o":
        is_open[x] = True
        through, waiting[x] = waiting[x], 0
    elif op == "c":
        is_open[x] = False
    elif not is_open[x]:
        through, waiting[x] = waiting[x], 0
    print(through, waiting[x])
