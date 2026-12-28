import sys
import numpy as np


def scaled(base, w, d, u, wrule, drule):
    c0, ch, classes, stages = base
    z = w * np.array([c0] + [s[3] for s in stages] + [ch], dtype=np.int64)
    unit = 100 * u
    x = w / 100 * np.array([c0] + [s[3] for s in stages] + [ch])
    if wrule == 2:
        wide = np.ceil(x / u).astype(np.int64) * u
    elif wrule == 3:
        wide = np.maximum(u, z // unit * u)
    else:
        wide = np.maximum(u, (2 * z + unit) // (2 * unit) * u)
        if wrule == 1:
            wide = np.where(1000 * wide < 9 * z, wide + u, wide)
    y = d * np.array([s[4] for s in stages], dtype=np.int64)
    f = d / 100 * np.array([s[4] for s in stages])
    deep = np.ceil(f).astype(np.int64) if drule == 0 else np.maximum(1, (y + 50) // 100 if drule == 1 else y // 100)
    return [int(v) for v in wide], [int(v) for v in deep]


def cost(base, w, d, size, u, wrule, drule):
    classes, stages = base[2], base[3]
    wide, deep = scaled(base, w, d, u, wrule, drule)

    def block(k, s, e, p, q, side):
        """Parameters, multiply-adds and the new side of one block."""
        h, after = e * p, -(-side // s)
        params, work = 0, 0
        if e > 1:
            params, work = p * h + 2 * h, p * h * side * side
        params += k * k * h + 2 * h + h * q + 2 * q
        work += (k * k * h + h * q) * after * after
        return params, work, after

    side, have = -(-size // 2), wide[0]
    params, work = 27 * have + 2 * have, 27 * have * side * side
    for (k, s, e, _, _), q, r in zip(stages, wide[1:], deep):
        p1, w1, side = block(k, s, e, have, q, side)
        p2, w2, _ = block(k, 1, e, q, q, side)
        params += p1 + (r - 1) * p2
        work += w1 + (r - 1) * w2
        have = q
    head = wide[-1]
    params += have * head + 2 * head + head * classes + classes
    work += have * head * side * side + head * classes
    return params, work


def rebuild_table(base, u, rows, asked):
    for wrule in range(4):
        for drule in range(3):
            if all(cost(base, w, d, size, u, wrule, drule) == (p, f) for w, d, size, p, f in rows):
                return wrule, drule, [cost(base, w, d, size, u, wrule, drule) for w, d, size in asked]
    return 0, 0, [cost(base, w, d, size, u, 0, 0) for w, d, size in asked]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 0

    def take(count):
        nonlocal at
        at += count
        return data[at - count:at]

    for _ in range(take(1)[0]):
        n, c0, ch, classes, u = take(5)
        base = (c0, ch, classes, [tuple(take(5)) for _ in range(n)])
        rows = [tuple(take(5)) for _ in range(take(1)[0])]
        asked = [tuple(take(3)) for _ in range(take(1)[0])]
        wrule, drule, costs = rebuild_table(base, u, rows, asked)
        print(wrule, drule)
        for (w, d, size), (params, work) in zip(asked, costs):
            wide, deep = scaled(base, w, d, u, wrule, drule)
            print(*wide, *deep)
            print(params, work)


main()
