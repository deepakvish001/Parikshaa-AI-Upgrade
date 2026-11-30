import sys


def solve(runs, queries):
    # TODO: runs[0..n-1] are the runs of overs 0..n-1. queries is a list of (l, r), 0-based,
    # both overs included. Return the list of totals, one per query.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    runs = [int(x) for x in data[2:2 + n]]
    queries = [(int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])) for k in range(q)]
    answers = solve(runs, queries)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
