import sys

# Plainly correct: pack word by word; unpack by cutting the packed string from the front, 1 character
# at a time, keeping the rest as a new string (slow on long lines, fine on small tests).
tokens = sys.stdin.read().split()
q = int(tokens[0])
pos = 1
out = []
for _ in range(q):
    kind = tokens[pos]
    pos += 1
    if kind == "ENCODE":
        k = int(tokens[pos])
        pos += 1
        pieces = []
        for _ in range(k):
            w = tokens[pos]
            pos += 1
            pieces.append(str(len(w)) + "#" + w)
        out.append("".join(pieces))
    else:
        rest = tokens[pos]
        pos += 1
        words = []
        while rest != "":
            digits = ""
            while rest[0] != "#":
                digits += rest[0]
                rest = rest[1:]
            rest = rest[1:]
            length = int(digits)
            words.append(rest[:length])
            rest = rest[length:]
        out.append(str(len(words)) + " " + " ".join(words))
print("\n".join(out))
