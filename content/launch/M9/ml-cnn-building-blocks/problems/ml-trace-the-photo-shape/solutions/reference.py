import sys
import numpy as np


def trace_shapes(shape, layers):
    now, shapes = tuple(shape), []
    for j, (kind, *v) in enumerate(layers, 1):
        if kind == "dense":
            if len(now) != 1 or now[0] != v[0]:
                return shapes, j
            now = (v[1],)
        elif len(now) != 3:
            return shapes, j
        elif kind == "flatten":
            now = (now[0] * now[1] * now[2],)
        else:
            c, h, w = now
            if kind == "conv":
                c_in, c_out, k, s, p = v
                if c_in != c:
                    return shapes, j
            else:
                c_out, (k, s), p = c, v, 0
            room_h, room_w = h + 2 * p - k, w + 2 * p - k
            if room_h < 0 or room_w < 0:
                return shapes, j
            now = (c_out, room_h // s + 1, room_w // s + 1)
        shapes.append(now)
    return shapes, 0


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        *shape, q = (int(v) for v in rows[at].split())
        layers = []
        for row in rows[at + 1:at + 1 + q]:
            kind, *v = row.split()
            layers.append((kind, *(int(x) for x in v)))
        at += 1 + q
        shapes, bad = trace_shapes(tuple(shape), layers)
        for s in shapes:
            print(*s)
        print("layer %d cannot work" % bad if bad else "all layers work")


main()
