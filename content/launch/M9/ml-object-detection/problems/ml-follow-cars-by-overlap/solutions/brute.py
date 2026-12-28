import sys


def share(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    if w <= 0 or h <= 0:
        return 0.0
    return w * h / ((a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - w * h)


def follow(photos, line, max_age, min_hits):
    alive = {}
    made = 0
    told = []
    for boxes in photos:
        pairs = []
        for name in alive:
            for j, b in enumerate(boxes):
                o = share(alive[name]["box"], b)
                if o >= line:
                    pairs.append((-o, name, j))
        pairs.sort()
        owner = [None] * len(boxes)
        linked = set()
        for _, name, j in pairs:
            if name not in linked and owner[j] is None:
                linked.add(name)
                owner[j] = name
                alive[name]["box"] = boxes[j]
                alive[name]["hits"] += 1
                alive[name]["missed"] = 0
        for name in list(alive):
            if name not in linked:
                alive[name]["missed"] += 1
                if alive[name]["missed"] > max_age:
                    del alive[name]
        for j, b in enumerate(boxes):
            if owner[j] is None:
                made += 1
                owner[j] = made
                alive[made] = {"box": b, "hits": 1, "missed": 0}
        told.append([name if alive[name]["hits"] >= min_hits else 0 for name in owner])
    return told


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        f, line, max_age, min_hits = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        photos = []
        for _ in range(f):
            m = int(data[at])
            at += 1
            photos.append([[int(v) for v in data[at + 4 * i:at + 4 * i + 4]] for i in range(m)])
            at += 4 * m
        for row in follow(photos, line, max_age, min_hits):
            print(" ".join(map(str, row)) if row else "-")


main()
