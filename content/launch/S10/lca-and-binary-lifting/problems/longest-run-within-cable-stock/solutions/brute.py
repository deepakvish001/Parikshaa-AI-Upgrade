import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget = data[0], data[1], data[2]
    parent = [0, 0] + data[3:n + 2]
    length = [0, 0] + data[n + 2:2 * n + 1]
    request = data[-m:]
    best, start = 0, 0
    for left in range(m):
        used = set()
        total = 0
        for right in range(left, m):
            a, b = request[left], request[right]
            while a != b:
                if a < b:
                    a, b = b, a
                if a not in used:
                    used.add(a)
                    total += length[a]
                a = parent[a]
            if total > budget:
                break
            if right - left + 1 > best:
                best, start = right - left + 1, left + 1
    print(best, start)


main()
