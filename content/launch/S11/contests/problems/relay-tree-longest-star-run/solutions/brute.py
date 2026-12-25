import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:n + 1]]
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[int(data[n + i]) - 1].append(i)
    out = []
    for v in range(n):
        stack, seen = [v], set()
        while stack:
            u = stack.pop()
            seen.add(c[u])
            stack.extend(children[u])
        best = run = 0
        last = None
        for x in sorted(seen):
            run = run + 1 if last is not None and x == last + 1 else 1
            best = max(best, run)
            last = x
        out.append(best)
    print(*out)


main()
