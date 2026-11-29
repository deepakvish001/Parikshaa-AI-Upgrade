import sys

sys.setrecursionlimit(20000)

out = []  # the numbers called out, in order


def count_up(n):
    # Base case: counting up to 0 says nothing.
    if n == 0:
        return  # viz: base
    # Leap of faith: count_up(n - 1) says 1 .. n - 1. We say n after it, on the way back up.
    count_up(n - 1)
    out.append(n)  # viz: say


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    count_up(n)
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
