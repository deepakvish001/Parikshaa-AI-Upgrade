import sys


def square_worth(to, coins, bold, small, big, keep):
    n = len(to)
    worth = [0.0] * n
    while True:
        new = [0.0] * n
        for s in range(n - 1):
            for sides, chance in ((small, 1 - bold[s]), (big, bold[s])):
                for k in range(1, sides + 1):
                    if s + k >= n:
                        got = keep * worth[s]
                    else:
                        q = to[s + k]
                        got = coins[q] + keep * worth[q]
                    new[s] += chance / sides * got
        moved = max(abs(p - q) for p, q in zip(new, worth))
        worth = new
        if moved < 1e-12:
            return worth


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, small, big, keep = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        to = [int(v) for v in data[at:at + n]]
        coins = [int(v) for v in data[at + n:at + 2 * n]]
        bold = [float(v) for v in data[at + 2 * n:at + 3 * n]]
        at += 3 * n
        print(" ".join("%.6f" % (v + 0.0) for v in square_worth(to, coins, bold, small, big, keep)))


main()
