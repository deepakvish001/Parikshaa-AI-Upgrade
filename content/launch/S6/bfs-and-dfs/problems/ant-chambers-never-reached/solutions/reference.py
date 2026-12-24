import sys


def unreached_chambers(n, u, v, s):
    # Return the chambers the ant cannot reach from s, in increasing order.
    tunnel = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        tunnel[a].append(b)
        tunnel[b].append(a)
    seen = [0] * (n + 1)
    seen[s] = 1
    stack = [s]
    while stack:
        x = stack.pop()  # viz: visit
        for y in tunnel[x]:
            if not seen[y]:
                seen[y] = 1
                stack.append(y)
    return [c for c in range(1, n + 1) if not seen[c]]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s = data[0], data[2]
    rest = unreached_chambers(n, data[3::2], data[4::2], s)
    print(len(rest))
    if rest:
        print(*rest)


main()
