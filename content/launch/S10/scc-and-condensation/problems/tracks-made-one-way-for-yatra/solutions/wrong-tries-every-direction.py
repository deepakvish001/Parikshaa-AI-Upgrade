import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    fixed, free = [], []
    for i in range(m):
        u, v, t = (int(x) for x in data[2 + 3 * i:5 + 3 * i])
        (fixed if t == 1 else free).append((u - 1, v - 1))
    fewest, largest = n + 1, 0
    for mask in range(1 << len(free)):
        reach = [1 << i for i in range(n)]
        for u, v in fixed:
            reach[u] |= 1 << v
        for i, (u, v) in enumerate(free):
            if mask >> i & 1:
                u, v = v, u
            reach[u] |= 1 << v
        for k in range(n):
            for i in range(n):
                if reach[i] >> k & 1:
                    reach[i] |= reach[k]
        sizes, seen = [], set()
        for i in range(n):
            if i not in seen:
                group = [j for j in range(n) if reach[i] >> j & 1 and reach[j] >> i & 1]
                seen.update(group)
                sizes.append(len(group))
        fewest = min(fewest, len(sizes))
        largest = max(largest, max(sizes))
    print(fewest, largest)


main()
