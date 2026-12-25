import sys


MOD = 998244353


def move(border, j, alive):
    # Return the new border, the new number of every old group (-1: it left), and the group of the new tree.
    raw = list(border)
    top = max(border) + 1
    joined = set()
    raw[j] = 0
    if alive:
        joined.add(border[j])
        if j > 0:
            joined.add(border[j - 1])
        joined.discard(0)
        raw = [top if g in joined else g for g in raw]
        raw[j] = top
    name = {0: 0}
    after = tuple(name.setdefault(g, len(name)) for g in raw)
    to = [name.get(top if g in joined else g, -1) for g in range(top)]
    return after, to, name.get(top, 0)


def expected_income(r, c, crates, survive):
    # Return the expected money modulo 998244353.
    inverse = pow(100, MOD - 2, MOD)
    # table[a][b] = expected (crates of group a) * (crates of group b); group 0 stands for the number 1
    layer = {(0,) * c: [[1]]}
    plan = {}
    answer, scale = 0, 1
    for i in range(r):
        for j in range(c):
            w = crates[i][j]
            following = {}
            gone = 0
            for border, table in layer.items():
                for alive, chance in ((True, survive[i][j]), (False, 100 - survive[i][j])):
                    if chance == 0:
                        continue
                    if (border, j, alive) not in plan:
                        plan[border, j, alive] = move(border, j, alive)
                    after, to, fresh = plan[border, j, alive]
                    if after not in following:
                        size = max(after) + 1
                        following[after] = [[0] * size for _ in range(size)]
                    new = following[after]
                    for a, x in enumerate(to):
                        if x < 0:
                            gone += chance * table[a][a]
                            continue
                        row, old = new[x], table[a]
                        for b, y in enumerate(to):
                            if y >= 0 and (x != y or a == b):
                                row[y] += chance * old[b]
                    if alive:
                        for b, y in enumerate(to):
                            extra = chance * w * table[0][b]
                            new[fresh][y] += extra
                            new[y][fresh] += extra
                        new[fresh][fresh] += chance * w * w * table[0][0]
            scale = scale * inverse % MOD
            answer = (answer + gone % MOD * scale) % MOD
            layer = {key: [[v % MOD for v in row] for row in table] for key, table in following.items()}  # viz: tree
    rest = sum(table[a][a] for table in layer.values() for a in range(1, len(table)))
    return (answer + rest % MOD * scale) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    rows = [data[2 + t * c:2 + t * c + c] for t in range(2 * r)]
    print(expected_income(r, c, rows[:r], rows[r:]))


main()
