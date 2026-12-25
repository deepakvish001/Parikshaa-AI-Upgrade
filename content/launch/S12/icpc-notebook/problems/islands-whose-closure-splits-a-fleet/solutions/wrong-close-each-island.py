import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    near = [[] for _ in range(n + 1)]
    at = 3
    for _ in range(m):
        u, v = data[at], data[at + 1]
        near[u].append(v)
        near[v].append(u)
        at += 2
    for _ in range(q):
        k = data[at]
        ships = data[at + 1:at + 1 + k]
        at += 1 + k
        total = 0
        for closed in range(1, n + 1):
            left = [s for s in ships if s != closed]
            if len(left) < 2:
                continue
            seen = {closed, left[0]}
            stack = [left[0]]
            while stack:
                x = stack.pop()
                for y in near[x]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
            if any(s not in seen for s in left):
                total += 1
        print(total)


main()
