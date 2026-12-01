import sys


def count_bits(mask, n):
    ones = 0
    for i in range(n):
        if (mask >> i) & 1:
            ones += 1
    return ones


def team_line(mask, names):
    parts = [str(mask)]
    for i in range(len(names)):
        if (mask >> i) & 1:
            parts.append(names[i])
    return " ".join(parts)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    names = data[2:2 + n]
    lines = []
    # Wrong: range((1 << n) - 1) stops at 2^n - 2, so the full mask 2^n - 1 is never seen.
    # Only the team with every student is lost, so this fails exactly when k == n.
    for mask in range((1 << n) - 1):
        if count_bits(mask, n) == k:
            lines.append(team_line(mask, names))
    teams = len(lines)
    lines.append(str(teams))
    sys.stdout.write("\n".join(lines) + "\n")


main()
