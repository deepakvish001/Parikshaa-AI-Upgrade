import sys

d = sys.stdin.read().split("\n")
n, q = map(int, d[0].split())
size, drain = [], []
for k in range(n):
    s, r = map(int, d[1 + k].split())
    size.append(s)
    drain.append(r)
level = [100] * n
used = [0] * n
for t in d[1 + n:1 + n + q]:
    p = t.split()
    i = int(p[1]) - 1
    if p[0] == "shoot":
        m = int(p[2])
        if level[i] - m * drain[i] < 0:
            print("low battery")
        elif used[i] + m > size[i]:
            print("card full")
        else:
            level[i] -= m * drain[i]
            used[i] += m
            print("ok")
    elif p[0] == "charge":
        level[i] = min(100, level[i] + int(p[2]))
    elif p[0] == "format":
        used[i] = 0
    elif p[0] == "swap":
        j = int(p[2]) - 1
        level[i], level[j] = level[j], level[i]
    else:
        print(level[i], size[i] - used[i])
for i in range(n):
    print(level[i], size[i] - used[i])
