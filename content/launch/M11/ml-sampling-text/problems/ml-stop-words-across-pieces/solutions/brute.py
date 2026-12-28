import sys


def fits(text, at, word):
    if at + len(word) > len(text):
        return False
    for j in range(len(word)):
        if text[at + j] != word[j]:
            return False
    return True


def cut_at_stop(pieces, stops):
    text = []
    for number, piece in enumerate(pieces, 1):
        for letter in piece:
            text.append(letter)
        for at in range(len(text)):
            for word in stops:
                if fits(text, at, word):
                    return "".join(text[:at]), number
    return "".join(text), len(pieces)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        pieces = data[at:at + a]
        at += a
        stops = data[at:at + b]
        at += b
        text, number = cut_at_stop(pieces, stops)
        print('"%s" %d' % (text, number))


main()
