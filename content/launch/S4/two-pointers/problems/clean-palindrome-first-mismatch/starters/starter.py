import sys


def check(line):
    # TODO: keep only letters and digits, ignore case. Return "YES" if the line reads the same
    # both ways, else "NO i j" with the 1-based places of the first pair that does not match.
    return ""


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = [check(lines[i].rstrip("\r")) for i in range(1, t + 1)]
    sys.stdout.write("\n".join(out) + "\n")


main()
