import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [set() for _ in range(n)]
    total = [0] * n
    for j in range(q):
        kind, a, b = (int(x) for x in data[2 + 3 * j:5 + 3 * j])
        if kind == 1:
            near[a - 1].add(b - 1)
            near[b - 1].add(a - 1)
        elif kind == 2:
            near[a - 1].discard(b - 1)
            near[b - 1].discard(a - 1)
        else:
            seen, stack = {a - 1}, [a - 1]
            while stack:
                x = stack.pop()
                total[x] += b
                for y in near[x]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
    print(*total)


main()
