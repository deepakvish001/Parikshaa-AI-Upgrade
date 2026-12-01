import sys


def capitalise_words(line):
    # A letter starts a word when it is at index 0 or right after a space.
    s = list(line)
    for i in range(len(s)):
        if i == 0 or s[i - 1] == " ":
            s[i] = s[i].upper()  # viz: up
    return "".join(s)


def main():
    line = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(capitalise_words(line) + "\n")


main()
