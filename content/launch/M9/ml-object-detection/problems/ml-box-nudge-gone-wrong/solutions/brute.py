import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        kx, ky, kw, kh, top = [float(x) for x in data[at + 1:at + 6]]
        at += 6
        for _ in range(n):
            ax, ay, aw, ah, x, y, w, h, p, q, r, s = [float(v) for v in data[at:at + 12]]
            at += 12
            out = [kx * (x - ax) / aw, ky * (y - ay) / ah]
            out += [kw * (math.log(w) - math.log(aw)), kh * (math.log(h) - math.log(ah))]
            grow_w, grow_h = r / kw, s / kh
            if grow_w > top:
                grow_w = top
            if grow_h > top:
                grow_h = top
            out += [ax + p * aw / kx, ay + q * ah / ky, aw * math.exp(grow_w), ah * math.exp(grow_h)]
            print(" ".join("%.6f" % v for v in out))


main()
