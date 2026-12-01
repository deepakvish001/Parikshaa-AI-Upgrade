import sys


def reverse_word(s):
    # Return a new string with the characters of s in the opposite order.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append(reverse_word(s))
    sys.stdout.write("\n".join(out) + "\n")


main()
