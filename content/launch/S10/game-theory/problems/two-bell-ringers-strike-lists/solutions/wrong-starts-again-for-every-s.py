import sys


def ring_outcomes(n, a, b):
    # Return [asha, bala, first, second] for s = 1..n.
    out = [0, 0, 0, 0]
    for s in range(1, n + 1):
        win_a = [False] * (s + 1)
        win_b = [False] * (s + 1)
        for u in range(1, s):
            win_a[u] = any(x <= u and not win_b[u - x] for x in a)
            win_b[u] = any(x <= u and not win_a[u - x] for x in b)
        win_a[s] = any(x <= s and not win_b[s - x] for x in a)
        win_b[s] = any(x <= s and not win_a[s - x] for x in b)
        if win_a[s] and win_b[s]:
            kind = 2
        elif win_a[s]:
            kind = 0
        elif win_b[s]:
            kind = 1
        else:
            kind = 3
        out[kind] += 1  # viz: s
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    print(*ring_outcomes(n, data[2:2 + p], data[3 + p:]))


main()
