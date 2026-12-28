import sys


def fine(v, r, goal, b):
    same = b * v * 100
    other = b * (b - 1) * r * v
    return same + other <= goal * 100 * b * b


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        v, r, b, goal = data[1 + 4 * i:5 + 4 * i]
        now = (b * v * 100 + b * (b - 1) * r * v) / (100 * b * b)
        far = 10 ** 30
        if not fine(v, r, goal, 10 ** 15):
            need = -1
        else:
            lo, hi = 0, 1
            while not fine(v, r, goal, hi):
                lo, hi = hi, hi * 2
            while hi - lo > 1:
                mid = (lo + hi) // 2
                if fine(v, r, goal, mid):
                    hi = mid
                else:
                    lo = mid
            need = hi
        print("%.6f %.6f %d" % (now, (far * v * 100 + far * (far - 1) * r * v) / (100 * far * far), need))


main()
