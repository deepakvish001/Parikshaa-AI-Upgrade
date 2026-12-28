import sys


def calm_scores(scores, said, push, often, once):
    out = []
    for w, s in enumerate(scores):
        c = 0
        for x in said:
            if x == w:
                c += 1
        if c:
            if s > 0:
                s = s / push
            else:
                s = s * push
            s = s - often * c - once
        out.append(s)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        push, often, once = (float(x) for x in data[at + 1:at + 4])
        at += 4
        scores = [float(x) for x in data[at:at + n]]
        at += n
        m = int(data[at])
        at += 1
        said = [int(x) for x in data[at:at + m]]
        at += m
        print(" ".join("%.6f" % x for x in calm_scores(scores, said, push, often, once)))


main()
