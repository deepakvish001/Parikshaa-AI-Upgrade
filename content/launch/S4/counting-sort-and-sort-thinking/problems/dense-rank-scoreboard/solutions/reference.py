import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:1 + n]]
    # Sort the team positions by score, highest first. We sort positions, not scores,
    # so every score still knows which team (input position) it belongs to.
    order = sorted(range(n), key=lambda j: -s[j])
    ans = [0] * n
    rank = 0
    prev = -1  # scores are at least 0, so the first team always starts a new score
    for i in order:
        if s[i] != prev:
            rank += 1
            prev = s[i]  # viz: newrank
        ans[i] = rank  # viz: give
    sys.stdout.write(" ".join(map(str, ans)) + "\n")


main()
