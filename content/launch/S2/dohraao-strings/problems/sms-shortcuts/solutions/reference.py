import sys


def expand_word(w, shorts, fulls):
    # Compare the whole word with every shortcut. Only an exact match is replaced.
    for i in range(len(shorts)):
        if w == shorts[i]:
            return fulls[i]
    return w


def main():
    lines = sys.stdin.read().split("\n")
    k = int(lines[0])
    shorts = []
    fulls = []
    for i in range(1, k + 1):
        a, b = lines[i].split()
        shorts.append(a)
        fulls.append(b)
    words = lines[k + 1].split()
    pieces = []
    for j in range(len(words)):
        w = words[j]
        piece = expand_word(w, shorts, fulls)
        pieces.append(piece)  # viz: word
    sys.stdout.write(" ".join(pieces) + "\n")


main()
