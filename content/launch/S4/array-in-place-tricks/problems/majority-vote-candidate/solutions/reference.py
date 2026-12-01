import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:1 + n]]
    # Pass 1 (Boyer-Moore vote): pair off 2 different votes and cancel them. A candidate with
    # more than half the votes cannot be cancelled away, so if a majority exists, it survives.
    cand, count = 0, 0
    for i in range(n):
        x = v[i]
        if count == 0:
            cand = x
            count = 1  # viz: new
        elif x == cand:
            count += 1  # viz: same
        else:
            count -= 1  # viz: other
    # Pass 2 (verify): the survivor is only a guess. Count its real votes.
    votes = 0
    for x in v:
        if x == cand:
            votes += 1
    ans = cand if 2 * votes > n else -1  # viz: verify
    sys.stdout.write(f"{ans}\n")


main()
