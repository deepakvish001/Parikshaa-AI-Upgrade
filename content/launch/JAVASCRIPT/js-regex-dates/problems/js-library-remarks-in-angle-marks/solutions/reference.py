import sys


def find(text):
    got = []
    at = 0
    while True:
        start = text.find("<<", at)
        if start < 0:
            return got
        end = text.find(">>", start + 2)
        if end < 0:
            return got
        got.append(text[start + 2:end])
        at = end + 2


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        got = find(lines[i] if i < len(lines) else "")
        print("|".join([str(len(got))] + got))


main()
