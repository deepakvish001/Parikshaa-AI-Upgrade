import sys


def reverse_number(n):
    # Take digits off the end of n one by one and put them on the end of rev.
    rev = 0
    while n > 0:
        digit = n % 10
        rev = rev * 10 + digit  # viz: build
        n //= 10
    return rev


def is_mirror(n):
    # A mirror number reads the same both ways: its reverse is itself.
    return reverse_number(n) == n


def solve(tokens, out):
    # One test case: read one pass number, print YES or NO.
    n = int(next(tokens))
    answer = "YES" if is_mirror(n) else "NO"
    out.append(answer)  # viz: print


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
