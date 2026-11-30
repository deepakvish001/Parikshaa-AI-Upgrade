import sys


def solve(a, queries):
    # TODO: a[0..n-1] are the readings of hours 1..n. queries is a list of (l, r), 1-based,
    # both hours included. Return, for each query, how many readings of hours l..r are even.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    queries = [(int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])) for k in range(q)]
    answers = solve(a, queries)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
