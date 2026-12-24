import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    home = data[1:n + 1]
    near = [[] for _ in range(n + 1)]
    for i in range(n + 1, len(data), 2):
        a, b = data[i], data[i + 1]
        near[a].append(b)
        near[b].append(a)
    best = None
    for gone in range(1, n + 1):
        left = sum(home) - home[gone - 1]
        pairs = left * (left - 1) // 2
        seen = {gone}
        for start in range(1, n + 1):
            if start in seen:
                continue
            seen.add(start)
            stack = [start]
            inside = 0
            while stack:
                x = stack.pop()
                inside += home[x - 1]
                for y in near[x]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
            pairs -= inside * (inside - 1) // 2
        if best is None or pairs > best[1]:
            best = (gone, pairs)
    print(*best)


main()
