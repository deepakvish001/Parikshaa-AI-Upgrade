import sys


# Wrong: looks at the NEXT character instead of the previous one, so it makes the letter
# before a space (and the very last letter) a capital: the LAST letter of every word.
def capitalise_words(line):
    s = list(line)
    for i in range(len(s)):
        if i == len(s) - 1 or s[i + 1] == " ":
            s[i] = s[i].upper()
    return "".join(s)


line = sys.stdin.readline().rstrip("\n")
print(capitalise_words(line))
