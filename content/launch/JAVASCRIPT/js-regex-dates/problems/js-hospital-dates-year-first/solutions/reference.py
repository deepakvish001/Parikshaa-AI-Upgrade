import re
import sys


def change(match):
    piece = match.group(0)
    parts = piece.split("/")
    if len(parts) != 3 or not (1 <= len(parts[0]) <= 2 and 1 <= len(parts[1]) <= 2 and len(parts[2]) == 4):
        return piece
    return "%s-%02d-%02d" % (parts[2], int(parts[1]), int(parts[0]))


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        text = lines[i] if i < len(lines) else ""
        print(re.sub(r"[0-9/]+", change, text))


main()
