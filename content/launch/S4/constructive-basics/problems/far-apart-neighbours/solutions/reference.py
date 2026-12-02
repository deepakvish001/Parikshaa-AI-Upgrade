import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    p = []
    for c in range(1, t + 1):
        n = int(data[c])  # viz: case
        if n == 2 or n == 3:
            # Roll number 2 has a neighbour, and every other roll number (1 or 3) is next to 2.
            out.append("-1")  # viz: none
            continue
        # All even roll numbers in order, then all odd ones: inside each half the gap is 2,
        # and where they meet the largest even (at least 4) stands next to 1.
        p = []
        for v in range(2, n + 1, 2):
            p.append(v)  # viz: even
        for v in range(1, n + 1, 2):
            p.append(v)  # viz: odd
        out.append(" ".join(map(str, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
