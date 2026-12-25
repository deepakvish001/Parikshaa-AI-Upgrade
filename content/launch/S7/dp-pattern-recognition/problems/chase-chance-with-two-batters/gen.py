import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mb, mr = A[1], A[2]
balls = rng.randint(max(1, mb // 2), mb)
runs = rng.randint(1, mr)
if A[0] >= 40:
    balls, runs = mb, mr


def five():
    cut = sorted(rng.randint(0, 100) for _ in range(4))
    pts = [0] + cut + [100]
    out = [pts[i + 1] - pts[i] for i in range(5)]
    if A[0] >= 40:
        out = [30 + rng.randint(0, 5), 30, 25, 0, 0]
        out[4] = rng.randint(0, 1)
        out[3] = 100 - sum(out)
    return out


# Args: seed maxballs maxruns [kind]. kind: tail (strong A, hopeless B), ones (only singles
# and dots: strike changes), sure (only singles, always scored: the answer is 1), fours (only
# dots, fours and rare outs with runs not a multiple of 4), short (one over boundary matters).
if len(A) > 3:
    kind = A[3]
    pairs = {
        "tail": ([35, 20, 15, 30, 0], [60, 25, 0, 0, 15]),
        "ones": ([10, 90, 0, 0, 0], [80, 20, 0, 0, 0]),
        "sure": ([0, 100, 0, 0, 0], [0, 100, 0, 0, 0]),
        "fours": ([70, 0, 0, 30, 0], [85, 0, 0, 14, 1]),
        "short": ([20, 70, 0, 10, 0], [90, 0, 0, 0, 10]),
    }
    if kind == "sure":
        runs = balls
    elif kind == "ones":
        runs = balls // 2
    elif kind == "fours":
        runs = min(mr, balls) - 1 | 1
    elif kind == "short":
        balls, runs = 13, 9
    print(balls, runs)
    for p in pairs[kind]:
        print(*p)
    sys.exit()
print(balls, runs)
print(*five())
print(*five())
