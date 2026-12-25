import sys


def fewest_hauls(m, start, jets):
    # jets[i] lists the hit levels of one minute in increasing order. Return the fewest hauls, or -1.
    def join(spans):
        out = []
        for a, b in spans:
            if out and a <= out[-1][1] + 1:
                if b > out[-1][1]:
                    out[-1] = (out[-1][0], b)
            else:
                out.append((a, b))
        return out

    gaps = [(a, b) for a, b in ((1, start - 1), (start + 1, m)) if a <= b]
    hauls = 0
    for wet in jets:
        hits = [(x, x) for x in wet]
        spans = []
        for a, b in gaps:
            if a > 1:
                a += 1
            if b < m:
                b -= 1
            if a <= b:
                spans.append((a, b))
        spans = join(sorted(spans + hits))
        if spans == [(1, m)]:
            hauls += 1
            spans = join(hits)
            if spans == [(1, m)]:
                return -1
            spot = 1 if not spans or spans[0][0] > 1 else spans[0][1] + 1
            spans = [(a, b) for a, b in ((1, spot - 1), (spot + 1, m)) if a <= b]
        gaps = spans  # viz: minute
    return hauls


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, t, start = data[:3]
    jets = []
    at = 3
    for _ in range(t):
        c = data[at]
        jets.append(data[at + 1:at + 1 + c])
        at += 1 + c
    print(fewest_hauls(m, start, jets))


main()
