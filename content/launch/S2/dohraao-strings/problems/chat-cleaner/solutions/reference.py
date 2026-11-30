import sys


def lower_word(w):
    # Only 'A'..'Z' change; digits and punctuation stay as they are.
    chars = []
    for c in w:
        if "A" <= c <= "Z":
            chars.append(chr(ord(c) - ord("A") + ord("a")))
        else:
            chars.append(c)
    return "".join(chars)


def main():
    line = sys.stdin.readline().rstrip("\n")
    words = line.split()  # any run of spaces is one gap
    pieces = []
    for w in words:
        piece = lower_word(w)
        pieces.append(piece)  # viz: word
    sys.stdout.write(" ".join(pieces) + "\n")


main()
