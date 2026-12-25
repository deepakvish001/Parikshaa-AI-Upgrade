import sys


def main():
    data = sys.stdin.read().split()
    w = int(data[1])
    queue = data[2:][::-1]
    lines, pieces = [], []
    while queue:
        word = queue.pop()
        trial = ".".join(pieces + [word])
        if len(trial) <= w:
            pieces.append(word)
            continue
        free = w - len("".join(p + "." for p in pieces))
        if free >= 3:
            pieces.append(word[:free - 1] + "-")
            queue.append(word[free - 1:])
        else:
            queue.append(word)
        lines.append(pieces)
        pieces = []
    lines.append(pieces)
    for number, pieces in enumerate(lines):
        if number + 1 < len(lines) and len(pieces) > 1:
            gaps = [1] * (len(pieces) - 1)
            turn = 0
            while sum(map(len, pieces)) + sum(gaps) < w:
                gaps[turn % len(gaps)] += 1
                turn += 1
            text = pieces[0]
            for gap, piece in zip(gaps, pieces[1:]):
                text += "." * gap + piece
        else:
            text = ".".join(pieces)
            while len(text) < w:
                text += "."
        print(text)


main()
