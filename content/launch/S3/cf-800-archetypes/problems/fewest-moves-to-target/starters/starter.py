import sys


def solve(a, b):
    # TODO: the fewest presses (UP adds any positive odd number, DOWN subtracts exactly 2)
    # to turn the score a into the score b.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        out.append(str(solve(int(data[2 * i - 1]), int(data[2 * i]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
