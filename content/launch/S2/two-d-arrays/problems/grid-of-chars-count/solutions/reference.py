import sys


def letter_counts(g):
    # counts[k] is how many times letter number k (a = 0, b = 1, ...) appears in the whole grid.
    counts = [0] * 26
    for r in range(len(g)):
        for c in range(len(g[r])):
            ch = g[r][c]
            k = ord(ch) - ord("a")
            counts[k] += 1  # viz: count
    return counts


def best_letter(counts):
    # Start from a, and move only on a strictly bigger count: a tie keeps the earlier letter.
    best = 0
    for k in range(1, 26):
        if counts[k] > counts[best]:
            best = k  # viz: better
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [data[2 + r].decode() for r in range(n)]
    counts = letter_counts(g)
    best = best_letter(counts)
    sys.stdout.write(chr(ord("a") + best) + " " + str(counts[best]) + "\n")


main()
