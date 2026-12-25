import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


# Args: seed n kind. Tree shapes: path star binary deep random.
# Aimed kinds: mixed (path, rich guests two apart and three apart), hub (grandmother barely
# beats one invitee but loses to all), forced (seated and unseated invitees both matter),
# heavy (every joy +10000), sour (every joy negative except a few).
n, kind = A[1], A[2]
if kind in ("mixed", "hub", "forced", "heavy", "sour"):
    print(n)
    if kind == "mixed":
        joy, up = [], list(range(1, n))
        while len(joy) < n:
            joy += [rng.randint(50, 99)] + [1] * rng.choice([1, 2])
        joy = joy[:n]
    elif kind == "hub":
        # groups of one host under the root with three guests of the host
        joy, up = [1], []
        while len(joy) < n:
            host = len(joy) + 1
            up.append(1)
            joy.append(rng.randint(50, 60))
            for _ in range(min(3, n - len(joy))):
                up.append(host)
                joy.append(rng.randint(30, 40))
    elif kind == "forced":
        # brooms: a chain whose guests are alternately dull and bright
        up = [rng.randint(max(1, i - 2), i - 1) for i in range(2, n + 1)]
        joy = [rng.choice([-5, 1, 2, 80]) for _ in range(n)]
    elif kind == "heavy":
        joy, up = [10000] * n, parents(n, "random")
    else:
        joy = [rng.randint(1, 9) if rng.random() < 0.001 else -rng.randint(1, 10000) for _ in range(n)]
        up = parents(n, "deep")
    print(*joy[:n])
    print(*up)
    sys.exit()
print(n)
big = 99 if n > 40 else 20
print(*arr(n, -big // 3, big))
if n > 1:
    print(*parents(n, kind))
