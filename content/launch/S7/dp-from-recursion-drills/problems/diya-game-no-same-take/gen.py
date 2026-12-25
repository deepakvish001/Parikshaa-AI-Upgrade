import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   rule: the copy rule changes the answer of the usual game
#   late: the answer is neither of the two smallest amounts
#   zero: no first move wins
#   deep: a tray of 100000 with steps of 1, too deep for plain recursion
if isinstance(A[1], str):
    mode = A[1]

    def solve(n, moves, plain=False):
        count, one = [0] * (n + 1), [0] * (n + 1)
        for x in range(1, n + 1):
            for m in moves:
                if m > x:
                    break
                y = x - m
                if count[y] == 0 or (not plain and count[y] == 1 and one[y] == m):
                    count[x] += 1
                    if count[x] == 2:
                        break
                    one[x] = m
        return one[n]

    while True:
        k = rng.randint(3, 6)
        moves = sorted(rng.sample(range(1, 21), k))
        if mode == "deep":
            moves = sorted({1, 2, *moves})
        n = rng.randint(2000, 3000)
        got = solve(n, moves)
        if mode == "rule" and got == solve(n, moves, True):
            continue
        if mode == "late" and got <= moves[1]:
            continue
        if mode == "zero" and got != 0:
            continue
        break
    if mode == "deep":
        n = 100000
    print(n, len(moves))
    print(*moves)
    sys.exit()

n, k, hi = A[1], A[2], A[3]
moves = sorted(rng.sample(range(1, hi + 1), k))
print(n, k)
print(*moves)
