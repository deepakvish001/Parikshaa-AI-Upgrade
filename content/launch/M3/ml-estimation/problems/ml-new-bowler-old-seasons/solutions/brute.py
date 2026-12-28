import sys


def bowler_forecast(a, b, wickets, balls, m, k):
    up, down = a, b
    for ball in range(balls):
        if ball < wickets:
            up += 1
        else:
            down += 1
    mean = up / (up + down)
    if up <= 1 and down <= 1:
        peak = mean
    else:
        # the sign of the slope of the curve, found by halving
        lo, hi = 0.0, 1.0
        for _ in range(100):
            mid = (lo + hi) / 2
            if (up - 1) * (1 - mid) > (down - 1) * mid:
                lo = mid
            else:
                hi = mid
        peak = (lo + hi) / 2
    chance = [1.0]
    for ball in range(m):
        after = [0.0] * (ball + 2)
        for got, c in enumerate(chance):
            p = (up + got) / (up + down + ball)
            after[got + 1] += c * p
            after[got] += c * (1 - p)
        chance = after
    exact = chance[k] if k <= m else 0.0
    return mean, peak, exact, sum(chance[k:])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b = float(data[at]), float(data[at + 1])
        wickets, balls, m, k = (int(x) for x in data[at + 2:at + 6])
        at += 6
        print("%.8f %.8f %.8f %.8f" % bowler_forecast(a, b, wickets, balls, m, k))


main()
