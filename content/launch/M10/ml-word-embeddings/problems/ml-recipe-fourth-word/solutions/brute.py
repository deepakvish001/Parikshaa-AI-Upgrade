import sys


def length(v):
    return sum(x * x for x in v) ** 0.5


def fourth_words(E, questions):
    unit = []
    for e in E:
        size = length(e)
        unit.append([x / size for x in e] if size > 0 else list(e))
    ids, scores = [], []
    for a, b, c in questions:
        g = [q - p + r for p, q, r in zip(unit[a], unit[b], unit[c])]
        size = length(g)
        found = []
        for i, z in enumerate(unit):
            if i in (a, b, c):
                continue
            s = 0.0
            if size >= 1e-9 and any(z):
                s = sum(x * y for x, y in zip(z, g)) / size
            found.append((i, s))
        top = max(s for _, s in found)
        for i, s in found:
            if s >= top - 1e-9:
                ids.append(i)
                scores.append(s)
                break
    return ids, scores


def main():
    lines = [x.split() for x in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        V, d, m = [int(x) for x in lines[at]]
        at += 1
        E = [[float(x) for x in r] for r in lines[at:at + V]]
        at += V
        questions = [[int(x) for x in r] for r in lines[at:at + m]]
        at += m
        for i, s in zip(*fourth_words(E, questions)):
            print("%d %.6f" % (i, s))


main()
