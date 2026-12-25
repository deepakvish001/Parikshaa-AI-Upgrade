import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    strokes = []
    for i in range(n):
        strokes.append(tuple(int(v) for v in data[1 + 3 * i:4 + 3 * i]))
    points = sorted({p for s, e, c in strokes for p in (s, e)})
    out = []
    for left, right in zip(points, points[1:]):
        total = 0
        for s, e, c in strokes:
            if s <= left and right <= e:
                total += c
        if total:
            out.append((left, right, total))
    print(len(out))
    for piece in out:
        print(*piece)


main()
