import sys

# Read the input line by line, exactly as it is laid out: a line with n, then a line
# with the n weights. Add each line of weights with sum(), and join the totals with " ".


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    totals = []
    for k in range(t):
        n = int(lines[1 + 2 * k])
        weights = list(map(int, lines[2 + 2 * k].split()))
        assert len(weights) == n
        totals.append(sum(weights))
    print(" ".join(map(str, totals)))


main()
