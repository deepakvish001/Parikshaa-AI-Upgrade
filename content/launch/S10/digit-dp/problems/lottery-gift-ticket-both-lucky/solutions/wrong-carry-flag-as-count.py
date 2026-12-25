import sys


def lucky_pairs(lo, hi, k, m):
    # Return how many x in [lo, hi] have x and x + k both lucky.
    add_sum = sum(map(int, str(k)))

    def upto(n):
        positions = max(len(str(n)), len(str(k)))
        # (carry, carries, sum of x mod m, x so far is above n so far) -> ways
        ways = {(0, 0, 0, False): 1}
        bound, add = n, k
        for _ in range(positions):
            top, a = bound % 10, add % 10
            bound //= 10
            add //= 10
            nxt = {}
            for (carry, carries, s, above), w in ways.items():
                for d in range(10):
                    c = 1 if d + a + carry >= 10 else 0
                    key = (c, min(1, carries + c), (s + d) % m, d > top or (d == top and above))
                    nxt[key] = nxt.get(key, 0) + w
            ways = nxt  # viz: digit
        total = 0
        for (carry, carries, s, above), w in ways.items():
            if not above and s == 0 and (add_sum - 9 * carries) % m == 0:
                total += w
        return total

    return upto(hi) - upto(lo - 1)


def main():
    lo, hi, k, m = map(int, sys.stdin.read().split())
    print(lucky_pairs(lo, hi, k, m))


main()
