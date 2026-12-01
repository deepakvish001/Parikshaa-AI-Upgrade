import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    votes = [int(x) for x in data[1:1 + n]]
    # Pass 1: Boyer-Moore with 2 candidates. Ids are at least 1, so 0 means "no candidate yet".
    c1, k1, c2, k2 = 0, 0, 0, 0
    for x in votes:
        if x == c1:
            k1 += 1   # viz: match1
        elif x == c2:
            k2 += 1   # viz: match2
        elif k1 == 0:
            c1, k1 = x, 1   # viz: take1
        elif k2 == 0:
            c2, k2 = x, 1   # viz: take2
        else:
            k1, k2 = k1 - 1, k2 - 1   # viz: cancel
    # Pass 2: count the real votes of each candidate and keep those with more than n / 3.
    winners = []
    for c in (c1, c2):
        if c != 0:
            real = votes.count(c)
            if 3 * real > n:
                winners.append(c)   # viz: keep
    winners.sort()
    out = winners if winners else [-1]
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
