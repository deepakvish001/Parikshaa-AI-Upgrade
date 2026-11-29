import sys


def build_report(lines):
    # Return the whole output as one string: the length of every line, one per line,
    # then the longest line itself (the first one on a tie). End every line with "\n".
    # A line can be empty, and spaces count as characters.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    lines = []
    for k in range(n):
        lines.append(data[1 + k] if 1 + k < len(data) else "")
    sys.stdout.write(build_report(lines))


main()
