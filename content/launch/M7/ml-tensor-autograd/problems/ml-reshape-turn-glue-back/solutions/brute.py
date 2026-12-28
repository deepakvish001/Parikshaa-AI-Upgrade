import sys


def cells_of(shape):
    n = 1
    for s in shape:
        n *= s
    return n


def spot(shape, place):
    at = 0
    for s, p in zip(shape, place):
        at = at * s + p
    return at


def places(shape):
    out = [()]
    for s in shape:
        out = [p + (i,) for p in out for i in range(s)]
    return out


def show(shape, flat):
    print(*([len(shape)] + list(shape)))
    print(" ".join("%.10g" % v for v in flat))


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        m = int(rows[at])
        made, leaves, count = [], [], 0
        for r in range(at + 1, at + 1 + m):
            word, *rest = rows[r].split()
            rest = [int(v) for v in rest]
            if word == "leaf":
                n = cells_of(rest)
                made.append((rest, list(range(count, count + n))))
                leaves.append((rest, count, n))
                count += n
            elif word == "reshape":
                made.append((rest[1:], made[rest[0]][1]))
            elif word == "turn":
                shape, home = made[rest[0]]
                axes = [a + len(shape) if a < 0 else a for a in rest[1:]]
                new = [shape[a] for a in axes]
                flat = []
                for p in places(new):
                    old = [0] * len(shape)
                    for q, a in enumerate(axes):
                        old[a] = p[q]
                    flat.append(home[spot(shape, old)])
                made.append((new, flat))
            else:
                parts = [made[i] for i in rest[1:]]
                axis = rest[0] + len(parts[0][0]) if rest[0] < 0 else rest[0]
                new = parts[0][0][:]
                new[axis] = sum(s[axis] for s, _ in parts)
                flat = []
                for p in places(new):
                    k, q = 0, p[axis]
                    while q >= parts[k][0][axis]:
                        q -= parts[k][0][axis]
                        k += 1
                    old = list(p)
                    old[axis] = q
                    flat.append(parts[k][1][spot(parts[k][0], old)])
                made.append((new, flat))
        seed = [int(v) for v in rows[at + 1 + m].split()]
        at += m + 2
        shape, home = made[-1]
        slope = [0] * count
        for h, v in zip(home, seed):
            slope[h] += v
        show(shape, [h + 1 for h in home])
        for s, start, n in leaves:
            show(s, slope[start:start + n])


main()
