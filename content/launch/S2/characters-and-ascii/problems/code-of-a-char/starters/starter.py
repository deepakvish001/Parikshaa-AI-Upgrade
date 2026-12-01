import sys


def code_of(c):
    # Return the ASCII code of the character c.
    # TODO: your code here
    return 0


def alphabet_position(c):
    # Return 1..26 if c is a letter ('a' or 'A' is 1), else 0.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        c = data[1 + k].decode()
        code = code_of(c)
        pos = alphabet_position(c)
        shown = str(pos) if pos > 0 else "-"
        out.append(str(code) + " " + shown)
    sys.stdout.write("\n".join(out) + "\n")


main()
