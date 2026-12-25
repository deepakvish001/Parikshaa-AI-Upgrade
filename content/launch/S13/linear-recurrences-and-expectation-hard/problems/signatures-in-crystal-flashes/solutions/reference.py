import sys


MOD = 998244353


def expected_flashes(c, r, words):
    k = len(words)
    power = [1]
    for _ in range(max(map(len, words))):
        power.append(power[-1] * c % MOD)
    bets = [[0] * k for _ in range(k)]  # bets[j][i]: ends of word i that are starts of word j
    inside = [0] * k  # the words inside word i
    for j, w in enumerate(words):
        size = len(w)
        back = [0] * size
        at = 0
        for i in range(1, size):
            while at and w[at] != w[i]:
                at = back[at - 1]
            if w[at] == w[i]:
                at += 1
            back[i] = at
        for i, text in enumerate(words):
            at = 0
            for ch in text:
                if at == size:
                    at = back[at - 1]
                while at and w[at] != ch:
                    at = back[at - 1]
                if w[at] == ch:
                    at += 1
                    if at == size and i != j:
                        inside[i] |= 1 << j
            total = 0
            while at:
                total += power[at]
                at = back[at - 1]
            bets[j][i] = total % MOD  # viz: pair

    def first_time(group):
        # sum over i of x[i] * bets[j][i] = 1 for every j, where x[i] = chance(i first) / time
        n = len(group)
        rows = [[bets[j][i] for i in group] + [1] for j in group]
        for col in range(n):
            at = col
            while rows[at][col] == 0:
                at += 1
            rows[col], rows[at] = rows[at], rows[col]
            inv = pow(rows[col][col], MOD - 2, MOD)
            rows[col] = [x * inv % MOD for x in rows[col]]
            for i in range(n):
                f = rows[i][col]
                if i != col and f:
                    rows[i] = [(x - f * y) % MOD for x, y in zip(rows[i], rows[col])]
        return pow(sum(row[n] for row in rows), MOD - 2, MOD)

    choose = [[0] * (k + 1) for _ in range(k + 1)]
    for a in range(k + 1):
        choose[a][0] = 1
        for b in range(1, a + 1):
            choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b]
    answer = 0
    late = k - r + 1  # the r-th smallest time is the late-th largest
    for mask in range(1, 1 << k):
        members = [i for i in range(k) if mask >> i & 1]
        size = len(members)
        if size < late:
            continue
        time = first_time([i for i in members if not inside[i] & mask])
        sign = -1 if (size - late) % 2 else 1
        answer += sign * choose[size - 1][late - 1] * time  # viz: group
    return answer % MOD


def main():
    data = sys.stdin.read().split()
    c, k, r = map(int, data[:3])
    print(expected_flashes(c, r, data[3 : 3 + k]))


main()
