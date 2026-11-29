import sys


def is_digit_char(c):
    return "0" <= c <= "9"


def is_letter_char(c):
    # Both groups are letters: 'a'..'z' and 'A'..'Z'.
    return "a" <= c <= "z" or "A" <= c <= "Z"


def kind_of(w):
    # Count both kinds over the WHOLE word, then decide.
    digits = 0
    letters = 0
    for c in w:
        if is_digit_char(c):
            digits += 1
        elif is_letter_char(c):
            letters += 1
    n = len(w)  # viz: count
    if digits == n:
        return "DIGITS"
    if letters == n:
        return "LETTERS"
    return "MIXED"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        kind = kind_of(w)
        out.append(kind)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
