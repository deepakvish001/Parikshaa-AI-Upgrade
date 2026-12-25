import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    cap, q = data[0], data[1]
    lines = [[], []]
    p = 2
    for _ in range(q):
        line, kind = lines[data[p] - 1], data[p + 1]
        p += 2
        if kind <= 2:
            t = data[p]
            p += 1
        if kind == 1:
            res = 0
            if len(line) < cap:
                line.append(t)
                res = 1
        elif kind == 2:
            res = -1
            line.insert(0, t)
            if len(line) > cap:
                res = line.pop()
        elif not line:
            res = -1
        elif kind == 3:
            res = line.pop(0)
        else:
            res = line.pop()
        print(res, len(line))


main()
