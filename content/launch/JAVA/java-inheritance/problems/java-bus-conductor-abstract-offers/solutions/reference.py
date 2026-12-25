import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    price, off, n, need, pct, q = data[:6]
    for qty in data[6:6 + q]:
        total = qty * price
        choices = [
            (max(total - off, 0), 0, "flat"),
            (price * (qty - qty // (n + 1)), 1, "free"),
            (total * (100 - pct) // 100 if qty >= need else total, 2, "bulk"),
        ]
        best = min(choices)
        print(best[2], best[0], total - best[0])


main()
