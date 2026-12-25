import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        near[u].append(v)
        near[v].append(u)
    seen = {1}
    stack = [1]
    ends = 0
    while stack:
        u = stack.pop()
        ends += len(near[u])
        for v in near[u]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    apart = len(seen) < n
    loop = ends // 2 >= len(seen)
    print("BOTH" if apart and loop else "APART" if apart else "LOOP" if loop else "TREE")


main()
