import sys


def upper_word(s):
    # Every letter as a capital.
    return s.upper()


def title_word(s):
    # The first letter as a capital, every other letter small.
    return s[0].upper() + s[1:].lower()


def make_card(line):
    first, last, city = line.split()  # viz: split
    card = upper_word(last) + ", " + title_word(first) + " (" + city + ")"  # viz: card
    return card


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    out = []
    for k in range(n):
        line = lines[1 + k]
        answer = make_card(line)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
