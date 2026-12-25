import sys


MOD = 998244353


def decide_chances(t, w, c):
    share = pow(100, MOD - 2, MOD)
    sure = sum(x for x, y in zip(w, c) if y == 100)
    total = sum(w)
    table = [1] + [0] * total
    top = 0
    for x, y in zip(w, c):
        if y == 100:
            continue
        yes = y * share % MOD
        no = (1 - yes) % MOD
        top += x
        moved = [0] * x + table[: top + 1 - x]
        table[: top + 1] = [(u * no + v * yes) % MOD for u, v in zip(table, moved)]
    gap = t - sure
    out = []
    for i, x in enumerate(w):
        others = [1] + [0] * total
        for j, (u, v) in enumerate(zip(w, c)):
            if j != i:
                yes = v * share % MOD
                for s in range(total, -1, -1):
                    others[s] = (others[s] * (1 - yes) + (others[s - u] * yes if s >= u else 0)) % MOD
        out.append(sum(others[max(t - x, 0):t]) % MOD)
    return out
    for x, y in zip(w, c):
        if y == 100:
            out.append(sum(table[max(gap, 0):max(gap + x, 0)]) % MOD)
            continue
        yes = y * share % MOD
        back = pow((1 - yes) % MOD, MOD - 2, MOD)
        more = yes * back % MOD
        rest = [v * back % MOD for v in table[: max(min(x, gap), 0)]]
        for v, earlier in zip(table[x : max(gap, 0)], rest):
            rest.append((v * back - earlier * more) % MOD)  # rest grows while it is read
        out.append(sum(rest[max(gap - x, 0):]) % MOD)  # viz: party
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    print(*decide_chances(t, data[2:2 * n + 2:2], data[3:2 * n + 2:2]))


main()
