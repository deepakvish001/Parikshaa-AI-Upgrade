import sys


def columns(lines):
    # Return the whole output as one string. Let m be the most words in any line.
    # Output line j (j = 1..m) has the j-th word of every line that has one, in line order,
    # with single spaces between them. Words in a line can be split by many spaces.
    # End every output line with "\n".
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    lines = []
    for k in range(n):
        lines.append(data[1 + k] if 1 + k < len(data) else "")
    sys.stdout.write(columns(lines))


main()
