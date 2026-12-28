import sys
import itertools


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        shapes, arrays = [], []
        for _ in range(3):
            k = int(data[at])
            shape = [int(x) for x in data[at + 1:at + 1 + k]]
            at += 1 + k
            size = 1
            for s in shape:
                size *= s
            shapes.append(shape)
            arrays.append([float(x) for x in data[at:at + size]])
            at += size
        axes = max(len(s) for s in shapes)
        wide = []
        for i in range(axes):
            sizes = [s[i - axes + len(s)] for s in shapes if i - axes + len(s) >= 0]
            wide.append(max(sizes))
        slopes = [[0.0] * len(a) for a in arrays]
        for spot in itertools.product(*[range(s) for s in wide]):
            g = float(data[at])
            at += 1
            used = []
            for shape in shapes:
                place = 0
                for size, i in zip(shape, spot[axes - len(shape):]):
                    place = place * size + (i if size > 1 else 0)
                used.append(place)
            a, b = arrays[0][used[0]], arrays[1][used[1]]
            slopes[0][used[0]] += g * b
            slopes[1][used[1]] += g * a
            slopes[2][used[2]] += g
        for shape, slope in zip(shapes, slopes):
            print(len(shape), *shape, *["%.8f" % v for v in slope])


main()
