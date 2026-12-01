import sys


def starts_with(w, p):
    # Return True if the word w starts with the piece p.
    # TODO: your code here
    return False


def ends_with(w, p):
    # Return True if the word w ends with the piece p.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + 2 * k].decode()
        p = data[2 + 2 * k].decode()
        a, b = starts_with(w, p), ends_with(w, p)
        out.append("BOTH" if a and b else "START" if a else "END" if b else "NONE")
    sys.stdout.write("\n".join(out) + "\n")


main()
