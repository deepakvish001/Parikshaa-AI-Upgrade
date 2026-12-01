import sys


def count_words(line):
    # split() with no argument treats any run of spaces as one gap
    # and ignores spaces at the start and the end.
    count = 0
    for w in line.split():
        count += 1  # viz: word
    return count


def main():
    line = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(str(count_words(line)) + "\n")


main()
