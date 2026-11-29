import sys

sys.setrecursionlimit(20000)

out = []  # the step numbers called, in order


def down_and_back(n):
    # Base case: no steps left, so turn around.
    if n == 0:
        return  # viz: base
    out.append(n)  # viz: down
    # Leap of faith: down_and_back(n - 1) does the whole trip below step n.
    down_and_back(n - 1)
    out.append(n)  # viz: up


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    down_and_back(n)
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
