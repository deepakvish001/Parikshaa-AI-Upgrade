import sys


def cut(piece, table):
    row = 0
    while row < len(table):
        left, right, made = table[row]
        out, i, hit = [], 0, False
        while i < len(piece):
            if piece[i:i + 2] == [left, right]:
                out.append(made)
                i += 2
                hit = True
            else:
                out.append(piece[i])
                i += 1
        piece = out
        row = 0 if hit else row + 1
    return piece


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, g, n = data[at:at + 3]
        at += 3
        table = [data[at + 3 * i:at + 3 * i + 3] for i in range(m)]
        at += 3 * m
        marks = {}
        for _ in range(g):
            number, ok, size = data[at:at + 3]
            if ok:
                marks["".join(map(chr, data[at + 3:at + 3 + size]))] = number
            at += 3 + size
        text = "".join(map(chr, data[at:at + n]))
        at += n
        answer, piece, i = [], [], 0
        while i < n:
            name = ""
            for size in range(1, 13):
                if i + size <= n and text[i:i + size] in marks:
                    name = text[i:i + size]
            if name:
                answer += cut(piece, table) + [marks[name]]
                piece = []
                i += len(name)
            else:
                piece.append(ord(text[i]))
                i += 1
        answer += cut(piece, table)
        print(len(answer))
        print(*answer)


main()
