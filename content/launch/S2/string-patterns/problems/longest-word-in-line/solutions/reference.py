import sys


def longest_word(line):
    # Strict > keeps the first word when two words are equally long.
    best = ""
    for w in line.split():
        n = len(w)  # viz: look
        if n > len(best):
            best = w  # viz: best
    return best


def main():
    line = sys.stdin.readline().rstrip("\n")
    best = longest_word(line)
    sys.stdout.write(best + " " + str(len(best)) + "\n")


main()
