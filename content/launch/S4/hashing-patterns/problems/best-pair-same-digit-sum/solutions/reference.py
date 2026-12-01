import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    best = {}   # digit sum -> the largest coupon value seen so far with that digit sum
    ans = -1
    for t in data[1:1 + n]:
        x = int(t)
        # Digit sum straight from the text: each byte is a digit's character code, and "0" is 48.
        s = sum(t) - 48 * len(t)
        # Check first: the best earlier coupon with the same digit sum is the best partner for x.
        if s in best:
            ans = max(ans, best[s] + x)   # viz: check
        # Then keep x if it is the largest of its digit sum so far.
        best[s] = max(best.get(s, 0), x)   # viz: keep
    print(ans)


main()
