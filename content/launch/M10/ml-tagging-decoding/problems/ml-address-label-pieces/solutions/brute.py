import sys


def read_label(pieces, tags):
    n = len(pieces)
    number = [0] * n
    kinds = [""]
    for i in range(n):
        if tags[i] == "O":
            continue
        kind = tags[i][2:]
        if tags[i][0] == "I" and i > 0 and tags[i - 1] != "O" and tags[i - 1][2:] == kind:
            number[i] = number[i - 1]
        else:
            kinds.append(kind)
            number[i] = len(kinds) - 1
    words, owner = [], []
    for i in range(n):
        if pieces[i][:2] == "##":
            continue
        text, seen, j = pieces[i], [number[i]], i + 1
        while j < n and pieces[j][:2] == "##":
            text += pieces[j][2:]
            seen.append(number[j])
            j += 1
        words.append(text)
        real = [s for s in seen if s > 0]
        owner.append(min(real) if real else 0)
    out = []
    for s in range(1, len(kinds)):
        mine = [w for w in range(len(words)) if owner[w] == s]
        if mine:
            out.append((kinds[s], mine[0], mine[-1], " ".join(words[w] for w in mine)))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        pieces = data[at + 1:at + 1 + n]
        tags = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        spans = read_label(pieces, tags)
        print(len(spans))
        for kind, first, last, text in spans:
            print(kind, first, last, text)


main()
