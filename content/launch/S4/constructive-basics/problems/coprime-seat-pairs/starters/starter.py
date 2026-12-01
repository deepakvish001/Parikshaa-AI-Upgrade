import sys


def solve(n, x, y):
    # TODO: return the lines to print for 1 quiz night: n lines "a b" that use every token
    # 1..2n once, include the team x y, and have gcd(a, b) = 1 in every team. Or ["-1"].
    return []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(t):
        out.extend(solve(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])))
    sys.stdout.write("\n".join(out) + "\n")


main()
