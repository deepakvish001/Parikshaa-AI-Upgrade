import sys


def middle_part(s):
    # Return the middle character of s (odd length) or the two middle characters (even length).
    # TODO: your code here
    return "?"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append(middle_part(s))
    sys.stdout.write("\n".join(out) + "\n")


main()
