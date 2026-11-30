import sys


# Wrong: reverses the characters of the whole line, so every word is spelled backwards too
# ("rain stops" becomes "spots niar" instead of "stops rain").
def reverse_words(line):
    return line[::-1].strip()


line = sys.stdin.readline().rstrip("\n")
print(reverse_words(line))
