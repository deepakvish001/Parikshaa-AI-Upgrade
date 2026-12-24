import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    need = data[1:n + 1]
    rows = [data[i:i + 3] for i in range(n + 1, len(data), 3)]
    near = [[] for _ in range(n + 1)]
    for i, (a, b, c) in enumerate(rows):
        near[a].append((b, i))
        near[b].append((a, i))
    total = sum(need)
    bad = 0
    for cut, (a, b, c) in enumerate(rows):
        seen = {1}
        stack = [1]
        wet = 0
        while stack:
            x = stack.pop()
            wet += need[x - 1]
            for y, i in near[x]:
                if i != cut and y not in seen:
                    seen.add(y)
                    stack.append(y)
        if total - wet > c:
            bad += 1
    print(bad)


main()
