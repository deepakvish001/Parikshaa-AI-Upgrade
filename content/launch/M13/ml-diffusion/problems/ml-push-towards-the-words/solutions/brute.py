import sys


def spread(row):
    mean = sum(row) / len(row)
    return (sum((v - mean) ** 2 for v in row) / len(row)) ** 0.5


def push_one(words, empty, avoid, mode, strength, mix):
    if mode == 0:
        return empty
    start = empty if mode == 1 else avoid
    pushed = [s + strength * (c - s) for c, s in zip(words, start)]
    wide = spread(pushed)
    if wide < 1e-8:
        return pushed
    ratio = spread(words) / wide
    return [mix * g * ratio + (1 - mix) * g for g in pushed]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        head = lines[at].split()
        at += 1
        for _ in range(int(head[0])):
            mode, strength = lines[at].split()
            rows = [[float(v) for v in lines[at + k].split()] for k in (1, 2, 3)]
            at += 4
            out = push_one(rows[0], rows[1], rows[2], int(mode), float(strength), float(head[3]))
            print(" ".join("%.6f" % v for v in out))


main()
