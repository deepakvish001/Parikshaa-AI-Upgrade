import sys


def clean_and_double(s):
    # s is a string of 1 to 18 digits, maybe with leading zeros, like "000250".
    # Return "<number> <number times 2>" with no leading zeros, like "250 500".
    # A string of only zeros is the number 0. Python's int() and str() do the conversions.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        out.append(clean_and_double(data[1 + k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
