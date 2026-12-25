import sys


def visit_order(n, u, v):
    # Return the chambers in the order the ant first enters them.
    tunnel = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        tunnel[a].append(b)
        tunnel[b].append(a)
    for row in tunnel:
        row.sort()
    seen = [0] * (n + 1)
    seen[1] = 1
    read = [0] * (n + 1)
    path = [1]
    diary = [1]
    while path:
        x = path[-1]
        if read[x] == len(tunnel[x]):
            path.pop()
            continue
        y = tunnel[x][read[x]]
        read[x] += 1
        if not seen[y]:
            seen[y] = 1
            diary.append(y)  # viz: enter
            path.append(y)
    return diary


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*visit_order(data[0], data[2::2], data[3::2]))


main()
