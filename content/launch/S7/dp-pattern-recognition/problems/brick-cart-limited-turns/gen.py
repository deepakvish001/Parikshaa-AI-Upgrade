import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed r c k maxbricks [kind]. kind: none (all random), stair (rich staircase with a
# turn at every step), exact (a rich path with exactly k turns and a richer one with k+1),
# bait (rich first cells to the side of the only rich region), full (every cell maxbricks).
r, c, k, hi = A[1], A[2], A[3], A[4]
kind = A[5] if len(A) > 5 else "none"
print(r, c, k)
if kind != "none":
    yard = [[hi if kind == "full" else rng.randint(0, hi // 100) for _ in range(c)] for _ in range(r)]
    if kind == "stair":
        for i in range(r):
            for j in (i, i + 1):
                if j < c:
                    yard[i][j] = hi
    elif kind == "exact":
        def plant(turns, value, flip):
            # monotone path from corner to corner with the given number of turns
            legs = turns + 1
            a, b = (legs + 1) // 2, legs // 2
            h, v = (b, a) if flip else (a, b)
            hs = [(c - 1) // h + (t < (c - 1) % h) for t in range(h)]
            vs = [(r - 1) // v + (t < (r - 1) % v) for t in range(v)]
            i = j = 0
            for t in range(legs):
                across = (t % 2 == 0) != flip
                for _ in range((hs if across else vs)[t // 2]):
                    i, j = i + (not across), j + across
                    yard[i][j] = max(yard[i][j], value)
        plant(k + 1, hi, True)
        plant(k, hi * 9 // 10, False)
    elif kind == "bait":
        for j in range(1, 6):
            yard[0][j] = hi
        for i in range(r // 2, r):
            yard[i][2] = hi
    for row in yard:
        print(*row)
    sys.exit()
for _ in range(r):
    print(*arr(c, 0, hi))
