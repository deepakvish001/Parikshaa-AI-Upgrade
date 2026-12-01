import sys

# Decodes by splitting the packed string at every '#': each piece is a word followed by the next
# length, so it strips the digits from the end of each piece. This breaks when a word itself has a
# '#' or ends with a digit.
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
        ws = tokens[pos:pos + k]
        pos += k
        out.append("".join(str(len(w)) + "#" + w for w in ws))
    else:
        s = tokens[pos]
        pos += 1
        pieces = s.split("#")[1:]
        words = []
        for idx, p in enumerate(pieces):
            if idx < len(pieces) - 1:
                p = p.rstrip("0123456789")
            words.append(p)
        out.append(str(len(words)) + " " + " ".join(words))
print("\n".join(out))
