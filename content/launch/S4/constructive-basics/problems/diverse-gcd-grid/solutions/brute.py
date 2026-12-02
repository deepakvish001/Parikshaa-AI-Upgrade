import sys
from itertools import permutations
from math import gcd

# With r + c different badges and the largest equal to r + c, the badges are exactly 1..r+c.
# So try every way to hand the badges 1..r+c to the r rows and c columns. For a choice R[i], C[j],
# the grid cell lcm(R[i], C[j]) is the smallest that is a multiple of both; if any grid works with
# these badges, this one does too. Check its real gcds. Prints 0 if no choice works. Small r + c only.


def lcm2(x, y):
    return x // gcd(x, y) * y


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for tc in range(t):
        r, c = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
        found = None
        for perm in permutations(range(1, r + c + 1)):
            R, C = perm[:r], perm[r:]
            g = [[lcm2(R[i], C[j]) for j in range(c)] for i in range(r)]
            ok = True
            for i in range(r):
                x = 0
                for j in range(c):
                    x = gcd(x, g[i][j])
                if x != R[i]:
                    ok = False
                    break
            if ok:
                for j in range(c):
                    x = 0
                    for i in range(r):
                        x = gcd(x, g[i][j])
                    if x != C[j]:
                        ok = False
                        break
            if ok:
                found = g
                break
        if found is None:
            out.append("0")
        else:
            out.extend(" ".join(map(str, row)) for row in found)
    print("\n".join(out))


main()
