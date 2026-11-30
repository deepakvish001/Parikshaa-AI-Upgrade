import sys


# Wrong: only 'a'..'z' counts as a letter, so a name with a capital like "Pooja" is called MIXED.
def is_letter_char(c):
    return "a" <= c <= "z"


def kind_of(w):
    digits = sum(1 for c in w if "0" <= c <= "9")
    letters = sum(1 for c in w if is_letter_char(c))
    if digits == len(w):
        return "DIGITS"
    if letters == len(w):
        return "LETTERS"
    return "MIXED"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(kind_of(data[1 + k]) for k in range(t)))
