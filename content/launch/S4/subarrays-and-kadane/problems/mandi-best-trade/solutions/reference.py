import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    # Buying on day a and selling on day b > a earns p[b] - p[a], which is the sum of the daily
    # changes d = p[i] - p[i - 1] for i = a + 1 .. b. So the best trade is the best block of
    # changes: Kadane. cur = best profit of a trade that sells on day i. Not trading earns 0.
    best = 0
    cur = 0
    for i in range(1, n):
        d = p[i] - p[i - 1]
        if cur < 0:
            # Every earlier buy day loses money by now: buy on day i - 1 instead (start fresh).
            cur = d  # viz: fresh
        else:
            # Keep the same buy day; today's change is added to its profit.
            cur += d  # viz: extend
        if cur > best:
            best = cur  # viz: better
    sys.stdout.write(f"{best}\n")


main()
