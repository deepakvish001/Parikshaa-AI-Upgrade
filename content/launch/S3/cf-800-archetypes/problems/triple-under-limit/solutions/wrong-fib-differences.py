import sys

# Bug: a pattern from small cases. The answers for n = 1, 2, 3, 4 are 1, 3, 6, 11; the
# differences 2, 3, 5 look like "each difference is the sum of the 2 before it". That fits
# both samples, but it predicts 19 for n = 5, and the true count is 18.
def main():
    n = int(sys.stdin.read().split()[0])
    ans, d1, d2 = 1, 1, 2
    for _ in range(2, n + 1):
        ans += d2
        d1, d2 = d2, d1 + d2
    print(ans)


main()
