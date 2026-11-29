import sys


def staircase(n):
    # Row i (1..n) is n - i spaces and then i '#'.
    out = []
    for i in range(1, n + 1):
        gap = n - i  # viz: gap
        row = " " * gap + "#" * i  # viz: row
        out.append(row)
    return "\n".join(out) + "\n"


def main():
    n = int(sys.stdin.read().split()[0])
    sys.stdout.write(staircase(n))


main()
