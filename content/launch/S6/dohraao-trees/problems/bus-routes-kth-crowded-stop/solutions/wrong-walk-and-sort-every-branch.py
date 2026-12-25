import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    r = [0] + [int(x) for x in data[2:n + 2]]
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[int(data[n + i])].append(i)
    out = []
    for v in range(1, n + 1):
        stack, values = [v], []
        while stack:
            at = stack.pop()
            values.append(r[at])
            stack.extend(children[at])
        values.sort()
        out.append(values[-k] if len(values) >= k else -1)
    print(*out)


main()
