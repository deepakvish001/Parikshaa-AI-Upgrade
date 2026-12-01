import sys


def main():
    data = sys.stdin.read().split()
    n, m, t = int(data[0]), int(data[1]), int(data[2])
    g = [[int(ch) for ch in data[3 + i]] for i in range(n)]
    # TODO: run t nights, updating g in place
    out = ["".join(map(str, row)) for row in g]
    sys.stdout.write("\n".join(out) + "\n")


main()
