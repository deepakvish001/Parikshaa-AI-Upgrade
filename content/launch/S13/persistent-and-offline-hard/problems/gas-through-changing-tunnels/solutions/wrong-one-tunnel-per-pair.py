import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    near = [set() for _ in range(n + 1)]
    ends = [None]
    meter = [0] * (n + 1)
    at = 2
    for _ in range(q):
        kind, a = data[at], data[at + 1]
        if kind == 1:
            b = data[at + 2]
            near[a].add(b)
            near[b].add(a)
            ends.append((a, b))
        elif kind == 2:
            a, b = ends[a]
            near[a].discard(b)
            near[b].discard(a)
        elif kind == 3:
            seen = {a}
            todo = [a]
            while todo:
                x = todo.pop()
                meter[x] += data[at + 2]
                for y in near[x]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
        else:
            print(meter[a])
        at += 3 if kind % 2 else 2


main()
