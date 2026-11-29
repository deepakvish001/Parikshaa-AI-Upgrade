import sys


# Wrong: "words = spaces + 1" is only true with exactly one space between words
# and no spaces at the ends.
def count_words(line):
    return line.count(" ") + 1


line = sys.stdin.readline().rstrip("\n")
print(count_words(line))
