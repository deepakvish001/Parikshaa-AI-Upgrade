import sys

data = iter(map(int, sys.stdin.read().split()))
k = next(data)
q = next(data)
tracks = [[] for _ in range(k + 1)]
shed = []
made = 0


def locate(c):
    for tr in tracks:
        if c in tr:
            return tr, tr.index(c)


for _ in range(q):
    op = next(data)
    if op == 1:
        made += 1
        tracks[next(data)].append(made)
    elif op == 2:
        c, d = next(data), next(data)
        tr, i = locate(c)
        del tr[i]
        tr, i = locate(d)
        tr.insert(i + 1, c)
    elif op == 3:
        a, b, t = next(data), next(data), next(data)
        tr, i = locate(a)
        j = tr.index(b)
        block = tr[i:j + 1]
        del tr[i:j + 1]
        tracks[t].extend(block)
    elif op == 4:
        tr, i = locate(next(data))
        del tr[i]
    elif op == 5:
        tr, i = locate(next(data))
        print(tr[i + 1] if i + 1 < len(tr) else 0)
    elif op == 6:
        t = next(data)
        if tracks[t]:
            shed.append(tracks[t].pop(0))
    elif op == 7:
        t = next(data)
        if shed:
            tracks[t].insert(0, shed.pop(0))
    else:
        t = next(data)
        tr = tracks[t]
        print(tr[0] if tr else 0, tr[-1] if tr else 0)
for t in range(1, k + 1):
    print(*tracks[t]) if tracks[t] else print("-")
