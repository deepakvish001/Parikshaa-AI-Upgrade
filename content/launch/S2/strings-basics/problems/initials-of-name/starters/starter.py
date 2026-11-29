import sys


def initials_of(name):
    # Return the capital first letter of every word in name, joined by dots, like "R.K.S".
    # Words can be separated by more than one space, and the line can start with spaces.
    # TODO: your code here
    return ""


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(t):
        out.append(initials_of(lines[1 + k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
