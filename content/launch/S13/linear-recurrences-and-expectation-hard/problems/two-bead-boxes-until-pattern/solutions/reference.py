import sys


MOD = 998244353


def expected_beads(pattern, box_a, box_b):
    # box_a[c - 1] and box_b[c - 1] are the weights of colour c. Return the expectation modulo MOD.
    n = len(pattern)
    inverse = [0, 1]
    for w in range(2, 1001):
        inverse.append((MOD - MOD // w) * inverse[MOD % w] % MOD)
    total_a, total_b = sum(box_a), sum(box_b)
    odds_a = [total_a * inverse[w] % MOD for w in box_a]
    odds_b = [total_b * inverse[w] % MOD for w in box_b]
    # from_a[j]: what 1 coin becomes over the first j beads if the first one comes from box A
    from_a, from_b = [1], [1]
    for i, c in enumerate(pattern):
        x, y = odds_a[c - 1], odds_b[c - 1]
        if i % 2 == 1:
            x, y = y, x
        from_a.append(from_a[-1] * x % MOD)
        from_b.append(from_b[-1] * y % MOD)  # viz: coin
    link = [0] * (n + 1)
    j = 0
    for i in range(1, n):
        while j and pattern[i] != pattern[j]:
            j = link[j]
        if pattern[i] == pattern[j]:
            j += 1
        link[i + 1] = j
    # money[last][start]: last and start are 0 for box A, 1 for box B
    money = [[0, 0], [0, 0]]
    j = n
    while j:
        # a player with an odd number of beads started at the box of the last bead
        other = 1 - j % 2
        money[0][other] += from_b[j] if other else from_a[j]
        money[1][1 - other] += from_a[j] if other else from_b[j]  # viz: border
        j = link[j]
    # x = P(last bead from A) = (players from A) - (players from B)
    gain_a = money[0][0] - money[0][1]
    gain_b = money[1][0] - money[1][1]
    x = gain_b * pow(1 - gain_a + gain_b, MOD - 2, MOD) % MOD
    return (x * sum(money[0]) + (1 - x) * sum(money[1])) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    print(expected_beads(data[2 : 2 + n], data[2 + n : 2 + n + m], data[2 + n + m : 2 + n + 2 * m]))


main()
