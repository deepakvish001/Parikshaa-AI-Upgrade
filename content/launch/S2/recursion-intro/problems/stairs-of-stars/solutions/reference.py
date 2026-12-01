import sys

sys.setrecursionlimit(20000)

out = []  # the rows of the staircase, top to bottom


def stairs(n):
    # Base case: a staircase with 0 steps has no rows.
    if n == 0:
        return  # viz: base
    # Leap of faith: stairs(n - 1) adds rows 1 .. n - 1. We add the row of n stars after it.
    stairs(n - 1)
    row = "*" * n
    out.append(row)  # viz: row


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    stairs(n)
    sys.stdout.write("\n".join(out) + "\n")


main()
