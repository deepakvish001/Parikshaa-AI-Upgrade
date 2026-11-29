import sys

sys.setrecursionlimit(20000)


def count_down(n, k, line):
    # Base case: the tank is empty (0 or less is left), so nothing more is noted.
    if n <= 0:
        return  # viz: base
    # Note this reading on the way down, then trust count_down(n - k) for the rest.
    line.append(n)  # viz: say
    count_down(n - k, k, line)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n, k = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        line = []
        count_down(n, k, line)
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
