import sys


def fits(piece):
    total = 0
    for code in range(1, 27):
        text = str(code)
        if len(text) == len(piece) and all(p == t or (p == "*" and t != "0") for p, t in zip(piece, text)):
            total += 1
    return total


def walk(note, at):
    if at == len(note):
        return 1
    total = fits(note[at:at + 1]) * walk(note, at + 1)
    if at + 2 <= len(note):
        total += fits(note[at:at + 2]) * walk(note, at + 2)
    return total


print(walk(sys.stdin.read().strip(), 0) % 1000000007)
