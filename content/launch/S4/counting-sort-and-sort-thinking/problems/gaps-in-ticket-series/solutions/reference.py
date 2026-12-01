import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = sorted(int(x) for x in data[1:1 + n])
    # After sorting, a missing number can only sit between 2 neighbours a < b: it is a + 1 .. b - 1.
    # Equal neighbours (a == b) have nothing between them, and range(a + 1, b) is then empty.
    out = []
    for i in range(1, n):
        a, b = t[i - 1], t[i]  # viz: pair
        for x in range(a + 1, b):
            out.append(x)  # viz: gap
    if out:
        sys.stdout.write(" ".join(map(str, out)) + "\n")
    else:
        sys.stdout.write("NONE\n")


main()
