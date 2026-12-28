import sys
import math


def main():
    data = [float(a) for a in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, slabs, b = int(data[at]), int(data[at + 1]), int(data[at + 2])
        near, far = data[at + 3], data[at + 4]
        fx, fy, cx, cy = data[at + 5:at + 9]
        R = [data[at + 9 + 3 * i:at + 12 + 3 * i] for i in range(3)]
        C = data[at + 18:at + 21]
        sky = data[at + 21:at + 24]
        at += 24
        balls = [data[at + 8 * j:at + 8 * j + 8] for j in range(b)]
        at += 8 * b
        thick = (far - near) / slabs
        for _ in range(n):
            u, v = data[at], data[at + 1]
            at += 2
            cam = [(u - cx) / fx, (v - cy) / fy, 1.0]
            left, paint, deep = 1.0, [0.0, 0.0, 0.0], 0.0
            entry = [C[k] + near * sum(R[i][k] * cam[i] for i in range(3)) for k in range(3)]
            leave = [C[k] + far * sum(R[i][k] * cam[i] for i in range(3)) for k in range(3)]
            length = math.dist(entry, leave) / slabs
            for i in range(slabs):
                part = (i + 0.5) / slabs
                P = [a + part * (c - a) for a, c in zip(entry, leave)]
                total, mix = 0.0, [0.0, 0.0, 0.0]
                for q in balls:
                    s = q[4] * math.exp(-sum((x - y) ** 2 for x, y in zip(P, q)) / (2 * q[3] * q[3]))
                    total += s
                    for k in range(3):
                        mix[k] += s * q[5 + k]
                if total == 0:
                    continue
                after = left * math.exp(-total * length)
                stopped = left - after
                left = after
                deep += stopped * (near + (i + 0.5) * thick)
                for k in range(3):
                    paint[k] += stopped * mix[k] / total
            solid = 1.0 - left
            colour = [p + left * s for p, s in zip(paint, sky)]
            print("%.6f %.6f %.6f %.6f %.6f" % (colour[0], colour[1], colour[2], solid, deep / solid if solid >= 0.001 else far))


main()
