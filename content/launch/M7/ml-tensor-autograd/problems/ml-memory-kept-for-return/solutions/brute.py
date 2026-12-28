import sys


def wide(a, b):
    a, b = list(a), list(b)
    while len(a) < len(b):
        a.insert(0, 1)
    while len(b) < len(a):
        b.insert(0, 1)
    return [max(x, y) if min(x, y) == 1 else x for x, y in zip(a, b)]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        tape = [x.split() for x in lines[at + 1:at + 1 + n]]
        at += n + 1
        root = n - 1
        shape, learns, users = [], [], [[] for _ in range(n)]
        for i, w in enumerate(tape):
            if w[0] in ("leaf", "data"):
                shape.append([int(x) for x in w[1:]])
                learns.append(w[0] == "leaf")
                continue
            into = [int(x) for x in w[1:]]
            for v in into:
                users[v].append(i)
            learns.append(any(learns[v] for v in into))
            if w[0] == "matmul":
                shape.append([shape[into[0]][0], shape[into[1]][1]])
            elif w[0] == "sum":
                shape.append([])
            elif len(into) == 2:
                shape.append(wide(shape[into[0]], shape[into[1]]))
            else:
                shape.append(shape[into[0]])
        size = []
        for s in shape:
            k = 1
            for x in s:
                k *= x
            size.append(k)
        base = [w[0] in ("leaf", "data") for w in tape]
        used = [False] * n
        used[root] = True
        for i in range(n - 1, -1, -1):
            used[i] = used[i] or any(used[u] for u in users[i])
        pushes = [i for i in range(n) if used[i] and learns[i] and not base[i]]
        wanted = [[] for _ in range(n)]
        for i in pushes:
            w = tape[i]
            if w[0] in ("mul", "matmul"):
                a, b = int(w[1]), int(w[2])
                if learns[a]:
                    wanted[b].append(i)
                if learns[b]:
                    wanted[a].append(i)
            elif w[0] == "square":
                wanted[int(w[1])].append(i)
            elif w[0] in ("tanh", "exp"):
                wanted[i].append(i)
        start = sum(size[i] for i in range(n) if base[i])
        most = start
        for now in range(n):
            if base[now]:
                continue
            there = start
            for v in range(now + 1):
                if not base[v] and (v == now or wanted[v] or max(users[v], default=-1) >= now):
                    there += size[v]
            most = max(most, there)
        held = [v for v in range(n) if not base[v] and wanted[v]]
        if learns[root]:
            most = max(most, start + sum(size[v] for v in held) + size[root])
            for now in reversed(pushes):
                there = start
                for v in range(n):
                    if not base[v] and wanted[v] and min(wanted[v]) <= now:
                        there += size[v]
                    if used[v] and learns[v]:
                        joined = v == root or max(u for u in users[v] if u in pushes) >= now
                        if joined and (base[v] or v <= now):
                            there += size[v]
                most = max(most, there)
        print(sum(size[v] for v in held), most)
        print(" ".join(map(str, held)) if held else "-")


main()
