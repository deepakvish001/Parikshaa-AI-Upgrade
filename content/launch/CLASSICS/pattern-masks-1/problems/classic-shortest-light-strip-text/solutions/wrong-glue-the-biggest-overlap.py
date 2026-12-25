import sys


def main():
    data = sys.stdin.read().split()
    names = sorted(set(data[1:]))
    names = [a for a in names if not any(a != b and a in b for b in names)]
    while len(names) > 1:
        best = None
        for i, a in enumerate(names):
            for j, b in enumerate(names):
                if i == j:
                    continue
                k = min(len(a), len(b))
                while k and not a.endswith(b[:k]):
                    k -= 1
                joined = a + b[k:]
                key = (-k, len(joined), joined)
                if best is None or key < best[0]:
                    best = (key, i, j, joined)
        _, i, j, joined = best
        names = [w for t, w in enumerate(names) if t not in (i, j)] + [joined]
    print(names[0])


main()
