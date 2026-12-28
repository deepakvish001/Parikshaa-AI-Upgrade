import sys


def read_stalls(points, eps, need, start):
    def close(p, q):
        return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 <= eps ** 2

    letters = ""
    crowded = [sum(1 for q in points if close(p, q)) >= need for p in points]
    for i, p in enumerate(points):
        if crowded[i]:
            letters += "C"
        elif any(crowded[j] and close(p, q) for j, q in enumerate(points)):
            letters += "B"
        else:
            letters += "N"
    if not crowded[start]:
        return letters, 0
    heard = {start}
    while True:
        more = {j for i in heard if crowded[i] for j in range(len(points)) if close(points[i], points[j])}
        if more <= heard:
            return letters, len(heard)
        heard |= more


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, eps, need, start = data[at:at + 4]
        at += 4
        points = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(n)]
        at += 2 * n
        print(*read_stalls(points, eps, need, start))


main()
