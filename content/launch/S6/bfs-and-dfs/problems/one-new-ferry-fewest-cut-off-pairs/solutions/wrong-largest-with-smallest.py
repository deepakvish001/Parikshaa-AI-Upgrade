import sys


def cut_off_pairs(n, u, v):
    # Return the fewest cut off pairs after adding at most one ferry.
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)
        ferry[b].append(a)
    seen = [0] * (n + 1)
    sizes = []
    for start in range(1, n + 1):
        if seen[start]:
            continue
        seen[start] = 1
        stack = [start]
        size = 0
        while stack:
            x = stack.pop()  # viz: visit
            size += 1
            for y in ferry[x]:
                if not seen[y]:
                    seen[y] = 1
                    stack.append(y)
        sizes.append(size)
    sizes.sort(reverse=True)
    if len(sizes) > 1:
        sizes = [sizes[0] + sizes[-1]] + sizes[1:-1]
    return n * (n - 1) // 2 - sum(z * (z - 1) // 2 for z in sizes)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(cut_off_pairs(data[0], data[2::2], data[3::2]))


main()
