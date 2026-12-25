import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    n = r * c
    crates, survive = data[2:2 + n], data[2 + n:]
    total = 0
    # (is it alive, chance) for every tree, without impossible cases
    cases = [[x for x in ((1, p), (0, 100 - p)) if x[1]] for p in survive]
    for picked in product(*cases):
        chance, alive = 1, 0
        for t, (lives, p) in enumerate(picked):
            chance *= p
            alive |= lives << t
        money, seen = 0, 0
        for start in range(n):
            if alive >> start & 1 and not seen >> start & 1:
                seen |= 1 << start
                stack, x = [start], 0
                while stack:
                    t = stack.pop()
                    x += crates[t]
                    near = []
                    if t % c:
                        near.append(t - 1)
                    if t % c < c - 1:
                        near.append(t + 1)
                    near += [t - c, t + c]
                    for u in near:
                        if 0 <= u < n and alive >> u & 1 and not seen >> u & 1:
                            seen |= 1 << u
                            stack.append(u)
                money += x * x
        total += chance * money
    mod = 998244353
    print(total * pow(pow(100, n, mod), mod - 2, mod) % mod)


main()
