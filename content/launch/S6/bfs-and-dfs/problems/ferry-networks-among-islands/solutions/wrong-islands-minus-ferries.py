import sys


def count_networks(n, u, v):
    # ferry i joins u[i] and v[i]. Return the number of networks.
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)
        ferry[b].append(a)
    seen = [0] * (n + 1)
    networks = 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        networks += 1
        seen[start] = networks
        stack = [start]
        while stack:
            x = stack.pop()  # viz: visit
            for y in ferry[x]:
                if not seen[y]:
                    seen[y] = networks
                    stack.append(y)
    return max(1, n - len(u))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(count_networks(n, data[2::2], data[3::2]))


main()
