import sys


def count_votes(votes, m):
    # Return a list cnt with m + 1 boxes, where cnt[c] is the number of votes for candidate c.
    # Box 0 is not used.
    cnt = [0] * (m + 1)
    # TODO: your code here
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    votes = [int(x) for x in data[2:2 + n]]
    cnt = count_votes(votes, m)
    sys.stdout.write(" ".join(str(cnt[c]) for c in range(1, m + 1)) + "\n")


main()
