import sys


def season_price(days, prices, new_days):
    n = len(days)
    mid = sum(days) / n
    wide = max(abs(d - mid) for d in days)
    x = [(d - mid) / wide for d in days]
    z = [(d - mid) / wide for d in new_days]
    known, fresh = [], []
    left = list(prices)
    answer = [0.0] * len(z)
    for k in range(4):
        a = [1.0] * n if k == 0 else [u * v for u, v in zip(known[-1], x)]
        b = [1.0] * len(z) if k == 0 else [u * v for u, v in zip(fresh[-1], z)]
        for _ in range(2):
            for p, r in zip(known, fresh):
                c = sum(u * v for u, v in zip(a, p)) / sum(v * v for v in p)
                a = [u - c * v for u, v in zip(a, p)]
                b = [u - c * v for u, v in zip(b, r)]
        w = sum(u * v for u, v in zip(a, left)) / sum(u * u for u in a)
        left = [v - w * u for u, v in zip(a, left)]
        answer = [v + w * u for u, v in zip(b, answer)]
        known.append(a)
        fresh.append(b)
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        days = [int(v) for v in data[at:at + n]]
        at += n
        prices = [float(v) for v in data[at:at + n]]
        at += n
        new_days = [int(v) for v in data[at:at + q]]
        at += q
        print(" ".join("%.9f" % v for v in season_price(days, prices, new_days)))


main()
