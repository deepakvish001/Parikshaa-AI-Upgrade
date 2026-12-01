import sys


def max_of_two(x, y):
    # Return the bigger of x and y.
    # TODO: your code here
    return 0


def min_of_two(x, y):
    # Return the smaller of x and y.
    # TODO: your code here
    return 0


def solve(tokens, out):
    # One test case: one hill station. Read n, then the n readings one by one.
    n = int(next(tokens))
    first = int(next(tokens))
    hi = first
    lo = first
    for _ in range(n - 1):
        x = int(next(tokens))
        hi = max_of_two(hi, x)
        lo = min_of_two(lo, x)
    out.append(str(hi - lo))


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
