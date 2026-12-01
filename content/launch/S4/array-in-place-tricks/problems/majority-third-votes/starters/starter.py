import sys


def solve(n, votes):
    # TODO: return the list of ids with more than n / 3 votes, in increasing order (empty if none).
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    votes = [int(x) for x in data[1:1 + n]]
    w = solve(n, votes)
    sys.stdout.write((" ".join(map(str, w)) if w else "") + "\n")


main()
