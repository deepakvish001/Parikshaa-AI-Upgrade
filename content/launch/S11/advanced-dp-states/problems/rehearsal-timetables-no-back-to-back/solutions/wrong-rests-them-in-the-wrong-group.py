import sys


def count_timetables(n, m, need, size):
    # Return the number of timetables modulo 998244353.
    MOD = 998244353
    if sum(need) != sum(size):
        return 0
    # (need 1, need 2, need 3, resting among need 1, resting among need 2)
    ways = {(need.count(1), need.count(2), need.count(3), 0, 0): 1}
    for d in size:
        new = {}
        for (c1, c2, c3, p, q), value in ways.items():
            for a3 in range(min(d, c3) + 1):
                for a2 in range(min(d - a3, c2 - q) + 1):
                    a1 = d - a3 - a2
                    if a1 > c1 - p - q:
                        continue
                    pick = math.comb(c3, a3) * math.comb(c2 - q, a2) * math.comb(c1 - p - q, a1)
                    key = (c1 - a1 + a2, c2 - a2 + a3, c3 - a3, a2, a3)
                    new[key] = (new.get(key, 0) + value * pick) % MOD  # viz: take
        ways = new
    return ways.get((0, 0, 0, 0, 0), 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(count_timetables(n, m, data[2:2 + n], data[2 + n:2 + n + m]))


import math
main()
