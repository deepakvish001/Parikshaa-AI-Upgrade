import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    near = [{} for _ in range(n + 1)]
    ends = [None]
    meter = [0] * (n + 1)
    at = 2
    for _ in range(q):
        kind = data[at]
        if kind == 1:
            a, b = data[at + 1], data[at + 2]
            near[a][len(ends)] = b
            near[b][len(ends)] = a
            ends.append((a, b))
            at += 3
        elif kind == 2:
            i = data[at + 1]
            for x in ends[i]:
                del near[x][i]
            at += 2
        elif kind == 3:
            seen = {data[at + 1]}
            todo = [data[at + 1]]
            while todo:
                x = todo.pop()
                meter[x] += data[at + 2]
                for y in near[x].values():
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            at += 3
        else:
            print(meter[data[at + 1]])
            at += 2


main()
