import sys

# Mistake: decodes by the separator instead of by the length. It splits at every '#'; each
# piece after the first is a word followed by the next length, so it strips the trailing digits.
# That breaks when a word holds '#' or ends with a digit.
s = sys.stdin.readline().rstrip("\n")
pieces = s.split("#")
words = []
for idx in range(1, len(pieces)):
    piece = pieces[idx]
    if idx < len(pieces) - 1:
        piece = piece.rstrip("0123456789")
    words.append(piece)
print(len(words))
for w in words:
    print(w)
