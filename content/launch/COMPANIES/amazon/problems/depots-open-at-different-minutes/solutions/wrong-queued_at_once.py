import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    R, C, k = int(data[0]), int(data[1]), int(data[2])
    g = data[3:3 + R]
    rest = [int(x) for x in data[3 + R:]]
    owner = {}
    q = deque()
    for i in sorted(range(k), key=lambda i: rest[3 * i + 2]):
        cell = (rest[3 * i] - 1, rest[3 * i + 1] - 1)
        owner[cell] = i
        q.append(cell)
    while q:
        a, b = q.popleft()
        for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
            if 0 <= x < R and 0 <= y < C and g[x][y] == "." and (x, y) not in owner:
                owner[(x, y)] = owner[(a, b)]
                q.append((x, y))
    count = [0] * k
    for i in owner.values():
        count[i] += 1
    print(*count)


main()
