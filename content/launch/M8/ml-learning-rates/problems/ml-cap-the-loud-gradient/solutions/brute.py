import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, wall, limit = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        sizes, flat = [], []
        for _ in range(k):
            r, c = int(data[at]), int(data[at + 1])
            size = r * c if c > 0 else r
            at += 2
            sizes.append(size)
            flat += [float(x) for x in data[at:at + size]]
            at += size
        walled = []
        for g in flat:
            if g > wall:
                walled.append(wall)
            elif g < -wall:
                walled.append(-wall)
            else:
                walled.append(g)
        norm = math.sqrt(math.fsum(g * g for g in flat))
        if norm > limit:
            short = [g * limit / norm for g in flat]
        else:
            short = flat[:]
        if norm == 0:
            cosine = 1.0
        else:
            other = math.sqrt(math.fsum(h * h for h in walled))
            cosine = math.fsum(g * h for g, h in zip(flat, walled)) / norm / other
        print("%.6f" % cosine)
        for row in (walled, short):
            start = 0
            for size in sizes:
                print(" ".join("%.6f" % (x + 0.0) for x in row[start:start + size]))
                start += size


main()
