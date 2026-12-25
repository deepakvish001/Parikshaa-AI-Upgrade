import sys


def solve(xs, ys, bit):
    if not xs and not ys:
        return 0
    if bit < 0:
        return 0
    low = ([v for v in xs if not v >> bit & 1], [v for v in ys if not v >> bit & 1])
    high = ([v for v in xs if v >> bit & 1], [v for v in ys if v >> bit & 1])
    total = solve(low[0], low[1], bit - 1) + solve(high[0], high[1], bit - 1)
    if any(low) and any(high):
        cross = [a ^ b for a in low[0][:200] for b in high[1][:200]]
        cross += [a ^ b for a in high[0][:200] for b in low[1][:200]]
        total += min(cross, default=0)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[0], data[1]
    print(solve(data[2:2 + p], data[2 + p:], 29))


main()
