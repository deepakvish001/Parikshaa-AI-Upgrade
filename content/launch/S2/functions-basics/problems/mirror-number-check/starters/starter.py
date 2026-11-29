import sys


def reverse_number(n):
    # Return n with its digits in the opposite order, for example 1230 -> 321.
    # TODO: your code here
    return 0


def is_mirror(n):
    # Return True if n reads the same both ways. Tip: use reverse_number.
    # TODO: your code here
    return False


def solve(tokens, out):
    # One test case: read one pass number, print YES or NO.
    n = int(next(tokens))
    out.append("YES" if is_mirror(n) else "NO")


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
