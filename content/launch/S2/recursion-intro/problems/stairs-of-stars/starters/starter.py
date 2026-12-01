import sys

sys.setrecursionlimit(20000)

out = []  # add each row (a string of stars) here, top to bottom


def stairs(n):
    # Add the rows 1 .. n to out. Use recursion: first stairs(n - 1), then the row of n stars.
    # Do not forget the base case.
    # TODO: your code here
    return


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    stairs(n)
    sys.stdout.write("\n".join(out) + "\n")


main()
