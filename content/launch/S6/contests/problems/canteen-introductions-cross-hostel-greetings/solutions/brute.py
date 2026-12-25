import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    hostel = [int(x) for x in data[2:2 + n]]
    near = [[] for _ in range(n)]
    at = 2 + n
    for _ in range(m):
        a, b = int(data[at]) - 1, int(data[at + 1]) - 1
        at += 2
        near[a].append(b)
        near[b].append(a)
        seen = [False] * n
        total = 0
        for start in range(n):
            if seen[start]:
                continue
            seen[start] = True
            stack = [start]
            size = 0
            same = {}
            while stack:
                v = stack.pop()
                h = hostel[v]
                total += 2 * (size - same.get(h, 0))
                size += 1
                same[h] = same.get(h, 0) + 1
                for u in near[v]:
                    if not seen[u]:
                        seen[u] = True
                        stack.append(u)
        print(total)


main()
