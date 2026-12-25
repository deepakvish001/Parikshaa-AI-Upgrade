import sys
import re

RUN = re.compile(r"([A-Z])\1\1+")


def crush(board):
    # board is a list of R strings, top row first. Return the final rows the same way.
    rows = list(board)
    while True:
        cells = [list(row) for row in rows]
        found = False
        for i, line in enumerate(rows):
            for j, sweet in enumerate(line):
                left, right = j, j
                while left > 0 and line[left - 1] == sweet:
                    left -= 1
                while right + 1 < len(line) and line[right + 1] == sweet:
                    right += 1
                if sweet != "." and right - left >= 2:
                    found = True
                    cells[i][j] = "."
        for j, line in enumerate("".join(column) for column in zip(*rows)):
            for hit in RUN.finditer(line):
                found = True  # viz: down
                for i in range(hit.start(), hit.end()):
                    cells[i][j] = "."
        if not found:
            return rows
        fallen = []
        for column in zip(*cells):
            left = "".join(column).replace(".", "")
            fallen.append("." * (len(cells) - len(left)) + left)
        cells = [list(row) for row in zip(*fallen)]  # viz: fall
        rows = ["".join(row) for row in cells]


def main():
    data = sys.stdin.read().split()
    height = int(data[0])
    print("\n".join(crush(data[2:2 + height])))


main()
