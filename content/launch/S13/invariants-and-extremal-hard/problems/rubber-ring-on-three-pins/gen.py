import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, hi, kind = A[1:5]


def border(points, loose):
    # the outer border; loose keeps the points in the middle of an edge too
    points = sorted(points)
    answer = set()
    for line_up in (points, points[::-1]):
        part = []
        for p in line_up:
            while len(part) > 1:
                (ax, ay), (bx, by) = part[-2:]
                t = (bx - ax) * (p[1] - ay) - (by - ay) * (p[0] - ax)
                if t < 0 or (t == 0 and not loose):
                    part.pop()
                else:
                    break
            part.append(p)
        answer |= set(part)
    return answer


while True:
    P = set()
    if kind == "ring" or kind == "fullring":
        # pins on one circle with whole coordinates, and some inside it
        r2 = hi * hi
        on = [(x, y) for x in range(-hi, hi + 1) for y in range(-hi, hi + 1)
              if x * x + y * y == r2] if hi < 100 else []
        if hi >= 100:
            for x in range(-hi, hi + 1):
                y = round((r2 - x * x) ** 0.5)
                if x * x + y * y == r2:
                    on += [(x, y), (x, -y)]
        on = sorted(set(on))
        rng.shuffle(on)
        P = set(on[:n] if kind == "fullring" else on[:max(3, n * 2 // 3)])
        while kind == "ring" and len(P) < n:
            x, y = rng.randint(-hi, hi), rng.randint(-hi, hi)
            if x * x + y * y < r2:
                P.add((x, y))
    elif kind == "bow":
        # nearly flat: a long low bow and pins just above it
        half = n // 2
        for i in range(half):
            x = rng.randint(-hi, hi)
            P.add((x, x * x // max(1, hi) - hi // 2))
        while len(P) < n:
            P.add((rng.randint(-hi, hi), rng.randint(-hi // 2, hi)))
    elif kind == "strip":
        while len(P) < n:
            P.add((rng.randint(-hi, hi), rng.randint(0, max(3, hi // 50))))
    elif kind == "corner":
        # most pins sit in one far corner
        P = {(-hi, -hi), (hi, -hi + 1)}
        while len(P) < n:
            P.add((hi - rng.randint(0, hi // 3 + 1), hi - rng.randint(0, hi // 3 + 1)))
    else:
        while len(P) < n:
            P.add((rng.randint(-hi, hi), rng.randint(-hi, hi)))
    # drop pins in the middle of a border edge until the promise holds
    while len(P) > 2:
        extra = border(P, True) - border(P, False)
        if not extra:
            break
        P -= extra
    if len(P) >= 3:
        break
P = list(P)
rng.shuffle(P)
n = len(P)
# k: a number, or -1 for all inside, -2 for the middle, -3 for any
k = {-1: n - 3, -2: (n - 3) // 2, -3: rng.randint(0, n - 3)}.get(k, k)
print(n, min(k, n - 3))
for x, y in P:
    print(x, y)
