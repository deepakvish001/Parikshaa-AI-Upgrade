import sys


def reverse_words(line):
    # Store the words first; split() drops every extra space.
    words = line.split()
    r = ""
    # Then walk the list from the end. A space goes only between two words.
    for k in range(len(words) - 1, -1, -1):
        if r != "":
            r += " "
        r += words[k]  # viz: take
    return r


def main():
    line = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(reverse_words(line) + "\n")


main()
