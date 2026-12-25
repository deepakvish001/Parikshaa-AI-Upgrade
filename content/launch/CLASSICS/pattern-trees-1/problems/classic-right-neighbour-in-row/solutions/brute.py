import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    out = [0] * (n + 1)
    depth = 0
    while True:
        row = []
        todo = [(1, 0)]
        while todo:
            v, d = todo.pop()
            if d == depth:
                row.append(v)
                continue
            for c in (data[2 * v], data[2 * v - 1]):
                if c:
                    todo.append((c, d + 1))
        if not row:
            break
        for i in range(len(row) - 1):
            out[row[i]] = row[i + 1]
        depth += 1
    print(*out[1:])


main()
