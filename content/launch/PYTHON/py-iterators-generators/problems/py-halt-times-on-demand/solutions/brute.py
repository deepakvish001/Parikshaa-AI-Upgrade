import sys

t = sys.stdin.read().split()
start, n, q = int(t[0]), int(t[1]), int(t[2])
g = [int(x) for x in t[3:]]
total = start
for i in range(q):
    if i == 0:
        print(start)
    elif i <= n:
        print("radio", g[i - 1])
        total += g[i - 1]
        print(total)
    else:
        print("over")
