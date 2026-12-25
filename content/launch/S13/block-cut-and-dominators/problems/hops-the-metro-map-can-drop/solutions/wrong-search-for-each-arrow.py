import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    at, arrows = 3, []
    for _ in range(k):
        line = data[at + 1:at + 1 + data[at]]
        at += 1 + data[at]
        arrows += list(zip(line, line[1:]))
    arrows += list(zip(data[at::2], data[at + 1::2]))
    out = [set() for _ in range(n + 1)]
    for u, v in arrows:
        out[u].add(v)
    dropped = 0
    for u, v in arrows:
        out[u].discard(v)
        seen, todo = {u}, [u]
        while todo:
            for x in out[todo.pop()]:
                if x not in seen:
                    seen.add(x)
                    todo.append(x)
        if v in seen:
            dropped += 1
        else:
            out[u].add(v)
    print(dropped)


main()
