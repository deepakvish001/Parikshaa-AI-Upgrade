import sys


def is_digit_char(c):
    # Return True if c is one of '0'..'9'.
    # TODO: your code here
    return False


def is_letter_char(c):
    # Return True if c is a letter, small or capital.
    # TODO: your code here
    return False


def kind_of(w):
    # Return "DIGITS", "LETTERS" or "MIXED" for the word w.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        out.append(kind_of(w))
    sys.stdout.write("\n".join(out) + "\n")


main()
