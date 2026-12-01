import sys


def main():
    lines = sys.stdin.read().split("\n")
    m = int(lines[0])
    speech = lines[1:m + 1]   # the m lines, spaces and punctuation included
    # TODO: count every word (a run of letters, without case); print the most said word
    # (the smallest on a tie) and its count, then the number of different words.
    sys.stdout.write("\n")


main()
