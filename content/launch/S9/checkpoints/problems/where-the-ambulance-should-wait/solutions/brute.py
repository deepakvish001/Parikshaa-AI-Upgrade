import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    v = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    points = {float(x) for x, _ in v}
    for x1, w1 in v:
        for x2, w2 in v:
            for s in (1, -1):
                if w1 != s * w2:
                    points.add((w1 * x1 - s * w2 * x2) / (w1 - s * w2))
    best = None
    for p in points:
        risks = sorted((w * abs(x - p) for x, w in v), reverse=True)
        score = sum(risks[:k])
        if best is None or score < best:
            best = score
    print(f"{best:.9f}")


main()
