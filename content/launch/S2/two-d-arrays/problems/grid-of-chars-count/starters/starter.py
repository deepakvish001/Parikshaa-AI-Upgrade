import sys


def letter_counts(g):
    # Return a list of 26 numbers: box k is how many times letter number k
    # (a = 0, b = 1, ...) appears in the whole grid g.
    counts = [0] * 26
    # TODO: your code here
    return counts


def best_letter(counts):
    # Return the letter number with the biggest count. On a tie, the earlier letter.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [data[2 + r].decode() for r in range(n)]
    counts = letter_counts(g)
    best = best_letter(counts)
    sys.stdout.write(chr(ord("a") + best) + " " + str(counts[best]) + "\n")


main()
