import sys

data = sys.stdin.read().split()
h = int(data[0])
sizes = [int(v) for v in data[2:2 + h]]
waiting = [[] for _ in range(h)]
broken = [False] * h
n = 0
p = 2 + h
while p < len(data):
    op = data[p]
    i = int(data[p + 1]) - 1
    p += 2
    full = 0
    done = []
    if op == "a":
        for _ in range(int(data[p])):
            n += 1
            if broken[i]:
                done.append((n, -1))
                continue
            waiting[i].append(n)
            if len(waiting[i]) == sizes[i]:
                full += 1
                done += [(x, k) for k, x in enumerate(waiting[i])]
                waiting[i] = []
        p += 1
    else:
        done = [(x, -1) for x in waiting[i]]
        waiting[i] = []
        broken[i] = op == "b"
    print(full, len(waiting[i]), *[f"{x}:{k}" for x, k in sorted(done)])
