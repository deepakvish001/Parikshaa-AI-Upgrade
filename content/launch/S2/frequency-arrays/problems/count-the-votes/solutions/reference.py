import sys


def count_votes(votes, m):
    # One box per candidate number. Box 0 is never used, so we make m + 1 boxes:
    # then box m exists and candidate c lives in box c.
    cnt = [0] * (m + 1)
    for i in range(len(votes)):
        v = votes[i]
        cnt[v] += 1  # viz: add
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    votes = [int(x) for x in data[2:2 + n]]
    cnt = count_votes(votes, m)
    sys.stdout.write(" ".join(str(cnt[c]) for c in range(1, m + 1)) + "\n")


main()
