import sys


MOD = 998244353


def shortest_rule(part, k):
    # the smallest r for which the linear equations for c1..cr have a solution
    for r in range(1, k + 1):
        rows = [part[n - r : n][::-1] + [part[n]] for n in range(r, len(part))]
        used, where = 0, []
        for col in range(r):
            at = next((i for i in range(used, len(rows)) if rows[i][col]), None)
            if at is None:
                continue
            rows[used], rows[at] = rows[at], rows[used]
            inv = pow(rows[used][col], MOD - 2, MOD)
            rows[used] = [x * inv % MOD for x in rows[used]]
            for i in range(len(rows)):
                if i != used and rows[i][col]:
                    f = rows[i][col]
                    rows[i] = [(x - f * y) % MOD for x, y in zip(rows[i], rows[used])]
            where.append(col)
            used += 1
        if any(row[r] for row in rows[used:]):
            continue
        rule = [1] * r  # weights that may be chosen freely (only when all readings are 0)
        for i, col in enumerate(where):
            rule[col] = rows[i][r]
        return rule
    return None


def follows(g, c):
    r = len(c)
    return all(sum(c[j] * g[n - 1 - j] for j in range(r)) % MOD == g[n] for n in range(r, len(g)))


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, g = data[0], data[1:]
    rule = shortest_rule(g, k)
    if rule and rule[-1] and follows(g, rule):
        print(0)
        return
    for e in range(6 * k):
        rule = shortest_rule(max(g[:e], g[e + 1 :], key=len), k)
        if not rule or rule[-1] == 0:
            continue
        r = len(rule)
        if e >= r:
            value = sum(rule[j] * g[e - 1 - j] for j in range(r)) % MOD
        else:
            rest = sum(rule[j] * g[e + r - 1 - j] for j in range(r - 1))
            value = (g[e + r] - rest) * pow(rule[-1], MOD - 2, MOD) % MOD
        if follows(g[:e] + [value] + g[e + 1 :], rule):
            print(e + 1, value)
            return


main()
