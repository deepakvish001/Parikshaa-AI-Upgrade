import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    for x in data[2 + 2 * n:]:
        best = 0
        todo = [(1, 0)]
        while todo:
            v, d = todo.pop()
            if d > best:
                best = d
            for c in (data[2 * v], data[2 * v + 1]):
                if c and c != x:
                    todo.append((c, d + 1))
        print(best)


main()
