import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    xs = [int(v) for v in data[1::2]]
    ys = [int(v) for v in data[2::2]]
    pts = list(zip(xs, ys))
    for other in pts:
        if other[1] != pts[0][1]:
            continue
        total = pts[0][0] + other[0]
        ok = True
        for x, y in pts:
            if (total - x, y) not in pts:
                ok = False
                break
        if ok:
            print("YES")
            return
    print("NO")


main()
