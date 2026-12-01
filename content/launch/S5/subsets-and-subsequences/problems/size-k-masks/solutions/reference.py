import sys


def count_bits(mask, n):
    # How many of the bits 0 .. n - 1 of mask are 1 (how many students are in the team).
    ones = 0
    for i in range(n):
        if (mask >> i) & 1:
            ones += 1
    return ones


def team_line(mask, names):
    # The mask in decimal, then the name of every student whose bit is 1, from bit 0 up.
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
    # Every mask from 0 to 2^n - 1, the full mask included, is one subset of the students.
    for mask in range(1 << n):
        ones = count_bits(mask, n)  # viz: check
        if ones == k:
            lines.append(team_line(mask, names))  # viz: team
    teams = len(lines)
    lines.append(str(teams))
    sys.stdout.write("\n".join(lines) + "\n")


main()
