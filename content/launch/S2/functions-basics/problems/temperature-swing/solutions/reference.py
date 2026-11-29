import sys


def max_of_two(x, y):
    # The bigger of two numbers. On a tie both are the same, so either is right.
    if x > y:
        return x
    return y


def min_of_two(x, y):
    # The smaller of two numbers.
    if x < y:
        return x
    return y


def solve(tokens, out):
    # One test case: one hill station. Read n, then the n readings one by one.
    n = int(next(tokens))
    first = int(next(tokens))
    hi = first
    lo = first  # viz: start
    for _ in range(n - 1):
        x = int(next(tokens))
        hi = max_of_two(hi, x)
        lo = min_of_two(lo, x)  # viz: update
    swing = hi - lo
    out.append(str(swing))  # viz: print


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
