import sys

MOD = 1_000_000_007


def tree_cost(a, b, c, n):
    # Base case: a task of size 0 costs nothing and splits no further.
    if n == 0:
        return 0  # viz: base
    # Work at this level: n^c, taken modulo MOD (reduce n first, so the square stays small).
    here = pow(n % MOD, c, MOD)
    # Leap of faith: all a children have the same size n // b, so one call gives the cost of each.
    rest = tree_cost(a, b, c, n // b)
    total = (here + a * rest) % MOD  # viz: combine
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b, c, n = (int(x) for x in data[pos:pos + 4])
        pos += 4
        out.append(str(tree_cost(a, b, c, n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
