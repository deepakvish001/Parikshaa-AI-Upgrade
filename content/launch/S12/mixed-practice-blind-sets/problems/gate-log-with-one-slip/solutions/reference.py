import sys


def clean_stretches(s):
    # s holds only 'O' and 'I'. Return the number of believable blocks.
    n = len(s)
    level = n + 3
    strict = [0] * (2 * n + 8)
    loose = [0] * (2 * n + 8)
    strict[level] = loose[level] = 1
    total = 0
    for i, ch in enumerate(s):
        level += 1 if ch == "O" else -1
        strict[level + 1] = 0
        loose[level + 3] = 0
        total += strict[level] + strict[level - 2] + loose[level + 2]  # viz: step
        strict[level] += 1
        loose[level] += 1
    return total


def main():
    s = sys.stdin.read().split()[0]
    print(clean_stretches(s))


main()
