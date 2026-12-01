import sys


def same_word(a, b):
    # Return True if a and b are exactly the same text, else False.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append("SAME" if same_word(a, b) else "DIFFERENT")
    sys.stdout.write("\n".join(out) + "\n")


main()
