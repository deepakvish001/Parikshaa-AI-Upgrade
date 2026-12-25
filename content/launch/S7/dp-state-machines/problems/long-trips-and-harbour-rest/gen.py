# Args: seed n m r lo hi | seed mode. Modes: short (good runs one day shorter than m), gap (good runs about
# r days apart), long (only very long trips pay), end (profit only on the last m days).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    n = 100000
    catch = []
    if A[1] == "short":
        m, r = 5, 1
        while len(catch) < n:
            catch += [rng.randint(5000, 10000) for _ in range(m - 1)] + [-10000] * 3
    elif A[1] == "gap":
        m, r = 3, 7
        while len(catch) < n:
            catch += [rng.randint(5000, 10000) for _ in range(rng.randint(3, 6))]
            catch += [rng.randint(-20, -1) for _ in range(rng.randint(r - 1, r + 1))]
    elif A[1] == "long":
        m, r = 500, 3
        while len(catch) < n:
            size = rng.randint(200, 900)
            catch += [rng.randint(1000, 10000) for _ in range(size)] + [-10000] * rng.randint(20, 80)
    else:
        m, r = 1000, 10
        catch = [-10000] * (n - m) + [10000] * m
    print(n, m, r)
    print(*catch[:n])
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, r, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(n, m, r)
print(*arr(n, lo, hi))
