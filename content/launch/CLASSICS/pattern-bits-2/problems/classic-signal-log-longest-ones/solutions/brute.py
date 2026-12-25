import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for word in data[1:]:
        n = int(word)
        best = 0
        for flip in range(32):
            text = format(n | (1 << flip), "032b")
            best = max(best, max(len(piece) for piece in text.split("0")))
        out.append(best)
    print(*out)


main()
