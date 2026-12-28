import sys


def nearest_depot(stalls, depots):
    answer = []
    for x, y in stalls:
        best, who = None, -1
        for j, (a, b) in enumerate(depots):
            d = (x - a) * (x - a) + (y - b) * (y - b)
            if best is None or d < best:
                best, who = d, j
        answer.append(who)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        points = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(n + k)]
        at += 2 * (n + k)
        print(*nearest_depot(points[:n], points[n:]))


main()
