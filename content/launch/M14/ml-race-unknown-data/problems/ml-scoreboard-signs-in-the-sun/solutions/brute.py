import sys


S = 14
MIDDLE = (S - 1) / 2
SQUARES = S * sum((i - MIDDLE) ** 2 for i in range(S))


def without_slope(photo):
    mean = sum(photo) / len(photo)
    down = sum((i // S - MIDDLE) * v for i, v in enumerate(photo)) / SQUARES
    across = sum((i % S - MIDDLE) * v for i, v in enumerate(photo)) / SQUARES
    return [v - mean - down * (i // S - MIDDLE) - across * (i % S - MIDDLE) for i, v in enumerate(photo)]


def bright_places(photo):
    top = sorted(photo)[-4]
    return [(i // S, i % S) for i, v in enumerate(photo) if v > 0.5 * top]


def best_meeting(places, photo):
    size = sum(v * v for v in photo) ** 0.5
    best = -1.0
    for up in range(-8, 9):
        for side in range(-8, 9):
            total = 0.0
            for r, c in places:
                r, c = r + up, c + side
                if 0 <= r < S and 0 <= c < S:
                    total += photo[r * S + c]
            best = max(best, total)
    return best / size / len(places) ** 0.5


def name_signs(k, old, names, new):
    lists = [bright_places(without_slope(x)) for x in old]
    out = []
    for photo in new:
        photo = without_slope(photo)
        total = [0.0] * k
        for places, name in zip(lists, names):
            total[name] += best_meeting(places, photo)
        out.append(max(range(k), key=lambda c: total[c]))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, p, q = (int(x) for x in data[at + 2:at + 5])
        at += 5
        old, names, new = [], [], []
        for _ in range(k * p):
            names.append(int(data[at]))
            old.append([float(x) for x in data[at + 1:at + 197]])
            at += 197
        for _ in range(q):
            new.append([float(x) for x in data[at:at + 196]])
            at += 196
        print(*name_signs(k, old, names, new))


main()
