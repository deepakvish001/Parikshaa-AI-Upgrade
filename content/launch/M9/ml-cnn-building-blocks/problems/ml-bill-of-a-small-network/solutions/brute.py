import sys


def places(side, k, s, p):
    count, start = 0, -p
    while start + k <= side + p:
        count += 1
        start += s
    return count


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        c, h, w, q = map(int, rows[at].split())
        stored, done = [], []
        for row in rows[at + 1:at + 1 + q]:
            kind, *v = row.split()
            v = [int(x) for x in v]
            learned = steps = 0
            if kind == "conv":
                out, k, s, p, b = v
                a, d = places(h, k, s, p), places(w, k, s, p)
                for _ in range(out):
                    learned += k * k * c + b
                    for _ in range(a):
                        steps += d * k * k * c
                c, h, w = out, a, d
            elif kind == "pool":
                h, w = places(h, *v, 0), places(w, *v, 0)
            else:
                for _ in range(v[0]):
                    learned += c * h * w + v[1]
                    steps += c * h * w
                c, h, w = v[0], 1, 1
            stored.append(learned)
            done.append(steps)
            print(learned, steps)
        at += 1 + q
        print(sum(stored), sum(done), stored.index(max(stored)) + 1, done.index(max(done)) + 1)


main()
