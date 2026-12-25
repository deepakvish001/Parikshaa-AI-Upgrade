import sys


def planting_ways(n, m, k, right, down):
    # right[i] and down[i] are strings of the signs = ! . Return the count modulo 10^9 + 7.
    mod = 10 ** 9 + 7
    moves = {}

    def steps(state, j, left_sign, up_sign, drop_left, drop_here):
        # all (next state, d or -1): d labels were on the border when a new kind was taken
        out = []
        d = max(state)
        for x in range(1, d + 2):
            if left_sign != "." and (x == state[j - 1]) != (left_sign == "="):
                continue
            if up_sign != "." and (x == state[j]) != (up_sign == "="):
                continue
            row = list(state)
            row[j] = x
            if drop_left:
                row[j - 1] = 0
            if drop_here:
                row[j] = 0
            name = {0: 0}
            for i, y in enumerate(row):
                if y not in name:
                    name[y] = len(name)
                row[i] = name[y]
            out.append((tuple(row), d if x > d else -1))
        return out

    ways = {(0,) * m: 1}
    for i in range(n):
        for j in range(m):
            left_sign = right[i][j - 1] if j else "."
            up_sign = down[i - 1][j] if i else "."
            drop_left = j > 0 and (i == n - 1 or down[i][j - 1] == ".")
            drop_here = j == m - 1 and (i == n - 1 or down[i][j] == ".")
            rule = (j, left_sign, up_sign, drop_left, drop_here)
            known = moves.setdefault(rule, {})
            after = {}
            for state, count in ways.items():
                if state not in known:
                    known[state] = steps(state, *rule)
                for to, d in known[state]:
                    add = count if d < 0 else count * (k - d) % mod
                    after[to] = (after.get(to, 0) + add) % mod
            ways = after  # viz: pit
    return sum(ways.values()) % mod


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    right = data[3:3 + n] if m > 1 else [""] * n
    down = data[len(data) - n + 1:] if n > 1 else []
    print(planting_ways(n, m, k, right, down))


main()
