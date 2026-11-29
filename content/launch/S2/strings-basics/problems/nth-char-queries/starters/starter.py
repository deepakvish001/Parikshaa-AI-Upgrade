import sys


def nth_char(s, i):
    # Return the i-th character of s as a string, counting from 1,
    # or "OUT" if there is no i-th character.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    q = int(data[1])
    out = []
    for k in range(q):
        i = int(data[2 + k])
        out.append(nth_char(s, i))
    sys.stdout.write("\n".join(out) + "\n")


main()
