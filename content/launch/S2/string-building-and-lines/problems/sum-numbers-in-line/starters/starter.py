import sys


def line_total(line):
    # line is one whole line of words separated by single spaces, like "room b12 has 4 beds".
    # Return the sum of the words that are numbers (every character a digit). "b12" and
    # "12b" are words, not numbers. A line with no numbers gives 0.
    # TODO: your code here
    return 0


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(t):
        out.append(str(line_total(lines[1 + k])))
    sys.stdout.write("\n".join(out) + "\n")


main()
