import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [tuple(int(v) for v in data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
    big = 10 ** 14
    faces = [(1, 0)]
    for x, y, _ in p:
        for u, v in ((y, -x), (-y, x)):
            faces.append((u, v))
            faces.append((u * big - v, v * big + u))
            faces.append((u * big + v, v * big - u))
    print(max(sum(w for x, y, w in p if x * u + y * v > 0) for u, v in faces))


main()
