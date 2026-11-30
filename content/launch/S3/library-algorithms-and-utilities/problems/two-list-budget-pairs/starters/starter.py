import sys


def solve(A, B, budgets):
    # TODO: return 1 line for every budget t: the number of pairs (a, b) with a + b <= t.
    # bisect_right on a sorted list counts the values <= x.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]
    B = [int(x) for x in data[3 + n:3 + n + m]]
    budgets = [int(x) for x in data[3 + n + m:3 + n + m + q]]
    sys.stdout.write("\n".join(solve(A, B, budgets)) + "\n")


main()
