import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]
out = []
live = []
made = 0


def open_tunnel(a, b):
    global made
    made += 1
    live.append(made)
    out.append((1, a, b))


def close_tunnel(at):
    live[at], live[-1] = live[-1], live[at]
    out.append((2, live.pop()))


def two():
    a = rng.randint(1, n)
    b = rng.randint(1, n - 1)
    return a, b + (b >= a)


if kind in ("path", "star"):
    many = min(n - 1, q // 3)
    order = list(range(1, many + 1))
    rng.shuffle(order)
    for i in order:
        open_tunnel(i if kind == "path" else 1, i + 1)
    out_ends = {j + 1: i for j, i in enumerate(order)}
elif kind == "tree":
    step = 1
    while step < n:
        for i in range(1, n - step + 1, 2 * step):
            if len(out) < q // 2:
                open_tunnel(i, i + step)
        step *= 2
elif kind == "early":
    # everything is open before the first leak and is closed one by one
    while len(out) < q // 3:
        open_tunnel(*two())
while len(out) < q - 1:
    p = rng.random()
    if kind in ("path", "star"):
        # open and close the same tunnels, mostly near the middle
        if p < 0.2 and live:
            i = out_ends[live[-1]] if live[-1] in out_ends else 1
            close_tunnel(rng.randrange(len(live)) if kind == "star" else -1)
            if rng.random() < 0.9 and len(out) < q - 1:
                a = i if kind == "path" else 1
                open_tunnel(a, i + 1)
                out_ends[made] = i
            continue
        p = 0.6 + p / 2.5
    if kind == "early":
        p = 0.3 + 0.7 * p
    if kind == "leaks":
        p = p if len(out) < q // 3 else 0.55 + 0.45 * p
    if p < 0.3:
        open_tunnel(*two())
    elif p < 0.5:
        if live:
            close_tunnel(rng.randrange(len(live)))
    elif p < 0.78:
        out.append((3, rng.randint(1, n), rng.randint(max(1, top // 2), top)))
    else:
        out.append((4, rng.randint(1, n)))
out.append((4, rng.randint(1, n)))
print(n, len(out))
for e in out:
    print(*e)
