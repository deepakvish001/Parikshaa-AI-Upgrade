import sys


def cut_page(tokens, size, overlap):
    rows = []
    at = 0
    done = len(tokens) == 0
    while not done:
        row = []
        for place in range(at, at + size):
            if place < len(tokens):
                row.append(tokens[place])
                if place == len(tokens) - 1:
                    done = True
            else:
                row.append(-1)
        rows.append((at, row))
        at = at + size - overlap
    return rows


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, size, overlap = map(int, lines[at].split())
        at += 1
        tokens = []
        if n:
            tokens = [int(x) for x in lines[at].split()]
            at += 1
        rows = cut_page(tokens, size, overlap)
        print(len(rows))
        for start, row in rows:
            print(start, *row)


main()
