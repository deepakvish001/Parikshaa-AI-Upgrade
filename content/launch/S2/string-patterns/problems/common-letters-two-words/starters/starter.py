import sys


def common_letters(a, b):
    # Return every letter that is in both a and b, once each, in a-z order, like "ap".
    # If no letter is in both words, return "NONE".
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        out.append(common_letters(data[1 + 2 * k], data[2 + 2 * k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
