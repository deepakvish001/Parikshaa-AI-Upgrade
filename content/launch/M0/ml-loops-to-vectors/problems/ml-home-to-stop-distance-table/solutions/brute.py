import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        pts = []
        for _ in range(n + m):
            pts.append((float(data[at]), float(data[at + 1])))
            at += 2
        print(n, m)
        for hx, hy in pts[:n]:
            row = []
            for sx, sy in pts[n:]:
                across = hx - sx if hx > sx else sx - hx
                up = hy - sy if hy > sy else sy - hy
                row.append("%.2f" % (across + up))
            print(" ".join(row))


main()
