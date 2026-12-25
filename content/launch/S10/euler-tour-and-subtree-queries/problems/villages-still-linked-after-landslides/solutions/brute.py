import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[int(data[v])].append(v)
    at = n + 1
    for _ in range(q):
        k = int(data[at])
        cut = set(int(x) for x in data[at + 1 : at + 1 + k])
        at += k + 1
        seen, todo = 0, [1]
        while todo:
            v = todo.pop()
            seen += 1
            todo.extend(c for c in kids[v] if c not in cut)
        print(seen)


main()
