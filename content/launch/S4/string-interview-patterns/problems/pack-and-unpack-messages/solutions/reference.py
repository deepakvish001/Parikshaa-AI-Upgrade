import sys


def main():
    tokens = sys.stdin.buffer.read().decode().split()
    q = int(tokens[0])
    pos = 1
    out = []
    for _ in range(q):
        kind = tokens[pos]
        pos += 1
        words = []
        if kind == "ENCODE":
            k = int(tokens[pos])
            pos += 1
            parts = []
            for _ in range(k):
                w = tokens[pos]
                pos += 1
                piece = str(len(w)) + "#" + w
                parts.append(piece)   # viz: pack
            out.append("".join(parts))
        else:
            s = tokens[pos]
            pos += 1
            i = 0
            while i < len(s):
                j = s.index("#", i)   # the first '#' after i ends the length
                length = int(s[i:j])
                word = s[j + 1:j + 1 + length]
                words.append(word)   # viz: unpack
                i = j + 1 + length
            out.append(str(len(words)) + " " + " ".join(words))
    sys.stdout.write("\n".join(out) + "\n")


main()
