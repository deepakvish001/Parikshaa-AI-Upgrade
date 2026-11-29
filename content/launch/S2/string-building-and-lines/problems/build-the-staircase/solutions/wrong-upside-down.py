import sys


# Wrong: puts n - i + 1 '#' on row i, so the widest row comes first and the
# staircase is drawn upside down.
def staircase(n):
    out = []
    for i in range(1, n + 1):
        out.append(" " * (i - 1) + "#" * (n - i + 1))
    return "\n".join(out) + "\n"


n = int(sys.stdin.read().split()[0])
sys.stdout.write(staircase(n))
