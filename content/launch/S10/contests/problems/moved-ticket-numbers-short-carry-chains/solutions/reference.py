import sys


def safe_tickets(l, r, k, c):
    # Count the x in [l, r] for which adding k never carries more than c columns in a row.
    def upto(top):
        if top <= 0:
            return 1 if top == 0 else 0
        width = max(len(str(top)), len(str(k)))
        ways = [0] * (2 * c + 2)
        ways[1] = 1
        a, b = top, k
        for _ in range(width):
            new = [0] * (2 * c + 2)
            for state, count in enumerate(ways):
                if not count:
                    continue
                run, low = divmod(state, 2)
                for d in range(10):
                    longer = run + 1 if d + b % 10 + (run > 0) >= 10 else 0
                    if longer <= c:
                        fits = d < a % 10 or (d == a % 10 and low)
                        new[longer * 2 + fits] += count
            ways = new  # viz: column
            a //= 10
            b //= 10
        return sum(ways[1::2])  # viz: total

    return upto(r) - upto(l - 1)


def main():
    l, r, k, c = map(int, sys.stdin.read().split())
    print(safe_tickets(l, r, k, c))


main()
