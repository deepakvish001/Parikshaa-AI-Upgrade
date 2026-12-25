import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n)]
    for i in range(1, n):
        p, w = int(data[2 * i]) - 1, int(data[2 * i + 1])
        near[i].append((p, w))
        near[p].append((i, w))
    pairs = []
    for s in range(n):
        stack = [(s, -1, 0)]
        while stack:
            u, back, d = stack.pop()
            if u > s:
                pairs.append((d, s, u))
            for v, w in near[u]:
                if v != back:
                    stack.append((v, u, d + w))
        if len(pairs) > 200000:
            pairs.sort()
            del pairs[100000:]
    pairs.sort()
    used = set()
    total = 0
    made = 0
    for d, a, b in pairs:
        if made < m and a not in used and b not in used:
            used.add(a)
            used.add(b)
            total += d
            made += 1
    print(total)


main()
