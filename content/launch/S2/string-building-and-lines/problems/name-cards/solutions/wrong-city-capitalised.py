import sys


# Wrong: gives the city the same treatment as the first name (first letter capital,
# the rest small), but the city must stay exactly as it was typed.
def title_word(s):
    return s[0].upper() + s[1:].lower()


def make_card(line):
    first, last, city = line.split()
    return last.upper() + ", " + title_word(first) + " (" + title_word(city) + ")"


lines = sys.stdin.read().split("\n")
n = int(lines[0])
sys.stdout.write("\n".join(make_card(lines[1 + k]) for k in range(n)) + "\n")
