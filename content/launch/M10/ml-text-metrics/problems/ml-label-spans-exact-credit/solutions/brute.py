import sys


def opens(tags, i, kind):
    if tags[i] == "B-" + kind:
        return True
    return tags[i] == "I-" + kind and (i == 0 or tags[i - 1] not in ("B-" + kind, "I-" + kind))


def is_span(tags, a, b, kind):
    if not opens(tags, a, kind):
        return False
    for i in range(a + 1, b + 1):
        if tags[i] != "I-" + kind:
            return False
    return b + 1 == len(tags) or tags[b + 1] != "I-" + kind


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        s, k = map(int, rows[at].split())
        types = rows[at + 1].split()
        at += 2
        every = []
        for kind in types:
            right = found = true = 0
            for i in range(s):
                x, y = rows[at + 2 * i].split(), rows[at + 2 * i + 1].split()
                for a in range(len(x)):
                    for b in range(a, len(x)):
                        u, v = is_span(x, a, b, kind), is_span(y, a, b, kind)
                        true += u
                        found += v
                        right += u and v
            every.append((right, found, true))
        at += 2 * s
        out, seen = [], []
        for right, found, true in every:
            if found + true == 0:
                out.append(-1.0)
            else:
                out.append(2 * right / (found + true))
                seen.append(out[-1])
        if seen:
            c, m, g = (sum(e[j] for e in every) for j in range(3))
            out += [c / m if m else 0.0, c / g if g else 0.0, 2 * c / (m + g), sum(seen) / len(seen)]
        else:
            out += [1.0] * 4
        print(" ".join("%.6f" % v for v in out))


main()
