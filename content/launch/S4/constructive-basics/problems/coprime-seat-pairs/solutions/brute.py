import sys
from math import gcd

# Plainly correct for small n: keep the friends' team, then repeatedly take the smallest token
# without a team and try every free partner with gcd 1 (a backtracking search over all ways to
# pair the rest). Print the first complete pairing, or -1 if the search finds none.
sys.setrecursionlimit(10000)


def search(free, teams):
    if not free:
        return True
    a = free[0]
    for i in range(1, len(free)):
        b = free[i]
        if gcd(a, b) == 1:
            teams.append((a, b))
            if search(free[1:i] + free[i + 1:], teams):
                return True
            teams.pop()
    return False


data = sys.stdin.read().split()
t = int(data[0])
res = []
for tc in range(t):
    n, x, y = int(data[1 + 3 * tc]), int(data[2 + 3 * tc]), int(data[3 + 3 * tc])
    teams = []
    if gcd(x, y) == 1 and search([v for v in range(1, 2 * n + 1) if v not in (x, y)], teams):
        res.append(f"{x} {y}")
        res.extend(f"{a} {b}" for a, b in teams)
    else:
        res.append("-1")
print("\n".join(res))
