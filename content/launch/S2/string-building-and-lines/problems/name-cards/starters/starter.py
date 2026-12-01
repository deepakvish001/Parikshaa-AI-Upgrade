import sys


def make_card(line):
    # line is one whole line "first last city" with single spaces, like "aMaN verMA delhi".
    # Return "LAST, First (city)": the last name all capitals, the first name with only its
    # first letter capital, and the city exactly as typed. Example: "VERMA, Aman (delhi)".
    # TODO: your code here
    return ""


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    out = []
    for k in range(n):
        out.append(make_card(lines[1 + k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
