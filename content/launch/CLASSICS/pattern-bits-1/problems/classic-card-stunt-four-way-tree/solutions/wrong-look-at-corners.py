import sys


def main():
    data = sys.stdin.read().split()
    n, rows = int(data[0]), data[1:]
    blocks = [(0, 0, n)]
    while blocks:
        line = ""
        later = []
        for r, c, size in blocks:
            last = size - 1
            seen = {rows[r][c], rows[r][c + last], rows[r + last][c], rows[r + last][c + last]}
            if len(seen) == 1:
                line += seen.pop()
            else:
                line += "*"
                h = size // 2
                later += [(r, c, h), (r, c + h, h), (r + h, c, h), (r + h, c + h, h)]
        print(line)
        blocks = later


main()
