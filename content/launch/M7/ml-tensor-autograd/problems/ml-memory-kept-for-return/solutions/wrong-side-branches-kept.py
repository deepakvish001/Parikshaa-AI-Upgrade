import sys
import numpy as np


def memory_bill(tape):
    n = len(tape)
    root = n - 1
    size, shapes, learns, last = [], [], [], list(range(n))
    base = [op in ("leaf", "data") for op, _, _ in tape]
    for i, (op, into, shape) in enumerate(tape):
        if base[i]:
            learns.append(op == "leaf")
        else:
            learns.append(any(learns[v] for v in into))
            for v in into:
                last[v] = i
            if op == "matmul":
                shape = (shapes[into[0]][0], shapes[into[1]][1])
            elif op == "sum":
                shape = ()
            else:
                shape = np.broadcast_shapes(*[shapes[v] for v in into])
        shapes.append(shape)
        size.append(int(np.prod(shape, dtype=np.int64)))

    used = [False] * n
    used[root] = True
    needs = [()] * n
    waiting = [0] * n
    for i in range(n - 1, -1, -1):
        op, into, _ = tape[i]
        used[i] = True
        if base[i]:
            continue
        for v in into:
            used[v] = True
        if not learns[i]:
            continue
        if op in ("mul", "matmul"):
            a, b = into
            needs[i] = set(([b] if learns[a] else []) + ([a] if learns[b] else []))
        elif op == "square":
            needs[i] = {into[0]}
        elif op in ("tanh", "exp"):
            needs[i] = {i}
        for v in needs[i]:
            waiting[v] += 1

    now = sum(size[i] for i in range(n) if base[i])
    most = now
    for i in range(n):
        if base[i]:
            continue
        now += size[i]
        most = max(most, now)
        for v in set(tape[i][1]) | {i}:
            if last[v] == i and waiting[v] == 0 and not base[v]:
                now -= size[v]
    held = [v for v in range(n) if waiting[v] and not base[v]]
    total = sum(size[v] for v in held)

    if learns[root]:
        has_slope = [False] * n
        has_slope[root] = True
        now += size[root]
        most = max(most, now)
        for i in range(n - 1, -1, -1):
            if base[i] or not used[i] or not learns[i]:
                continue
            for v in tape[i][1]:
                if learns[v] and not has_slope[v]:
                    has_slope[v] = True
                    now += size[v]
            most = max(most, now)
            now -= size[i]
            for v in needs[i]:
                waiting[v] -= 1
                if waiting[v] == 0 and not base[v]:
                    now -= size[v]
    return held, total, most


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        tape = []
        for text in lines[at + 1:at + 1 + n]:
            w = text.split()
            rest = tuple(int(x) for x in w[1:])
            tape.append((w[0], (), rest) if w[0] in ("leaf", "data") else (w[0], rest, None))
        at += n + 1
        held, total, most = memory_bill(tape)
        print(total, most)
        print(" ".join(map(str, held)) if len(held) else "-")


main()
