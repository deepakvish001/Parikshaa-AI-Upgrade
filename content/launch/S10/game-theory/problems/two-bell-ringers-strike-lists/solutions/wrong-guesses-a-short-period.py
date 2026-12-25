import sys


def ring_outcomes(n, a, b):
    # Return [asha, bala, first, second] for s = 1..n.
    win_a = [False] * (n + 1)
    win_b = [False] * (n + 1)
    out = [0, 0, 0, 0]
    kinds = []
    span = max(a) + max(b)
    for s in range(1, n + 1):
        if s > 2 * span:
            out[kinds[(s - 1) % span]] += 1
            continue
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
        kinds.append(kind)
        out[kind] += 1
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    print(*ring_outcomes(n, data[2:2 + p], data[3 + p:]))


main()
