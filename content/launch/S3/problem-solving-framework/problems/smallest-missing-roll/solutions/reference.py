import sys


def smallest_missing(n, rolls):
    # The answer is at most n + 1, so only rolls 1..n+1 matter.
    seen = [False] * (n + 2)
    for r in rolls:
        if r <= n + 1:
            seen[r] = True          # viz: mark
    c = 1                           # viz: start
    while seen[c]:
        c += 1                      # viz: step
    ans = c                         # viz: found
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rolls = list(map(int, data[1:1 + n]))
    sys.stdout.write(str(smallest_missing(n, rolls)) + "\n")


main()
