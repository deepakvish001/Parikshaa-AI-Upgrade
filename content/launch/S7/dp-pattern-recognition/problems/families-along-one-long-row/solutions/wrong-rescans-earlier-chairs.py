import sys


def seat_guests(n, family, want):
    INF = 10**9
    prev = [INF] * (n + 1)
    for j in range(len(family)):
        cur = [INF] * (n + 1)
        same = j > 0 and family[j] == family[j - 1]
        low = 0 if j == 0 else INF
        for c in range(1, n + 1):
            if j > 0 and c >= 2 and prev[c - 2] < low:
                low = prev[c - 2]
            base = prev[c - 1] if same else (0 if j == 0 else min(prev[:max(0, c - 1)], default=INF))
            if base < INF:
                cur[c] = base + abs(c - want[j])  # viz: sit
        prev = cur
    best = min(prev)
    return best if best < INF else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(seat_guests(n, data[2:2 + m], data[2 + m:2 + 2 * m]))


main()
