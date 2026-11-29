import sys


def compress(s):
    # Return the run-length form of s: every run of equal letters becomes the letter and then
    # the length of the run, like ddddffs -> d4f2s1. A length can have several digits.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append(compress(s))
    sys.stdout.write("\n".join(out) + "\n")


main()
