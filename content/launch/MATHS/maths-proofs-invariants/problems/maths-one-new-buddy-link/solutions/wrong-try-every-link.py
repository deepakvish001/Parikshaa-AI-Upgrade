import sys


def fine(n, value, near, x, y):
    colour = [0] * n
    for start in range(n):
        if colour[start]:
            continue
        colour[start] = 1
        group = [start]
        two = True
        diff = total = 0
        for room in group:
            diff += colour[room] * value[room]
            total += value[room]
            extra = [y] if room == x else [x] if room == y else []
            for other in near[room] + extra:
                if not colour[other]:
                    colour[other] = -colour[room]
                    group.append(other)
                elif colour[other] == colour[room]:
                    two = False
        if (diff != 0) if two else (total % 2 != 0):
            return False
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    value = data[2: 2 + n]
    near = [[] for _ in range(n)]
    for i in range(m):
        a, b = data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1
        near[a].append(b)
        near[b].append(a)
    if fine(n, value, near, -1, -1):
        print(0)
        return
    for x in range(n):
        for y in range(x + 1, n):
            if fine(n, value, near, x, y):
                print(1)
                return
    print(-1)


main()
