import sys
from functools import lru_cache

# Brute force: try every choice. Between two events (an arrival or a finish) nothing new
# happens, so at each event try every waiting request as the one to work on until the
# next event, and keep the smallest total.


def smallest_total(arrive, need):
    n = len(arrive)

    @lru_cache(maxsize=None)
    def best(time, left):
        if all(x == 0 for x in left):
            return 0
        later = [arrive[j] for j in range(n) if left[j] > 0 and arrive[j] > time]
        nxt = min(later) if later else None
        waiting = [j for j in range(n) if left[j] > 0 and arrive[j] <= time]
        if not waiting:
            return best(nxt, left)  # nobody is here yet: wait for the next arrival
        res = None
        for j in waiting:
            run = left[j] if nxt is None else min(left[j], nxt - time)
            nl = list(left)
            nl[j] -= run
            end = time + run
            cost = (end if nl[j] == 0 else 0) + best(end, tuple(nl))
            res = cost if res is None else min(res, cost)
        return res

    return best(0, tuple(need))


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    a = [int(data[pos + 2 * j]) for j in range(n)]
    p = [int(data[pos + 2 * j + 1]) for j in range(n)]
    pos += 2 * n
    out.append(str(smallest_total(a, p)))
print("\n".join(out))
