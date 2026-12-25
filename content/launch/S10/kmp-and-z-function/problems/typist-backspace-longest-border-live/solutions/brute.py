import sys


def main():
    keys = sys.stdin.read().split()[0]
    page = ""
    out = []
    for key in keys:
        page = page[:-1] if key == "<" else page + key
        best = 0
        for length in range(1, len(page)):
            if page[:length] == page[-length:]:
                best = length
        out.append(best)
    print(*out)


main()
