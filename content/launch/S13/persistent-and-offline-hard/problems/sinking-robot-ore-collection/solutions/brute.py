import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    c = data[1]
    rows = sorted(zip(data[2::4], data[4::4], data[3::4], data[5::4]))
    best = []
    for t, d, x, v in rows:
        top = 0
        for (t2, d2, x2, _), old in zip(rows, best):
            far = abs(x - x2)
            if d2 <= d and far <= t - t2:
                top = max(top, old - c * far)
        best.append(top + v)
    print(max(best))


main()
