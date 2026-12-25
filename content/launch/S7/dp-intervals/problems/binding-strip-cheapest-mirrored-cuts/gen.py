import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n k top [mode]. Modes: pairs (doubled letters, even pieces), oneodd (all a but one b),
# alternate (abab of even length, only an end cut is needed), planted (mirrored pieces with cheap
# true borders and dear cuts elsewhere).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, top = A[1], A[2], A[3]
s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(n))
c = arr(n - 1, 1, top)
if MODE == "pairs":
    s = "".join(ch * 2 for ch in s)[:n]
elif MODE == "oneodd":
    at = rng.randint(n // 4, 3 * n // 4)
    s = "a" * at + "b" + "a" * (n - at - 1)
elif MODE == "alternate":
    s = ("ab" * n)[:n]
    c = arr(n - 1, top // 2, top)
    c[0] = top // 3
    c[n - 2] = top // 4
elif MODE == "planted":
    parts, size, borders = [], 0, []
    while size < n:
        half = "".join(rng.choice("abc") for _ in range(rng.randint(1, 20)))
        piece = half + half[::-1][rng.randint(0, 1) :]
        parts.append(piece)
        size += len(piece)
        borders.append(size)
    s = "".join(parts)[:n]
    c = arr(n - 1, top // 2, top)
    for b in borders:
        if b < n:
            c[b - 1] = rng.randint(1, top // 100 + 1)
print(s)
if n > 1:
    print(*c)
