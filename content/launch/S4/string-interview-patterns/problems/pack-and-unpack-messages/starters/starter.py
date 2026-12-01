import sys


def main():
    tokens = sys.stdin.buffer.read().decode().split()
    q = int(tokens[0])
    pos = 1
    out = []
    for _ in range(q):
        kind = tokens[pos]
        pos += 1
        if kind == "ENCODE":
            k = int(tokens[pos])
            pos += 1
            words = tokens[pos:pos + k]
            pos += k
            # TODO: pack the words as <length>#<word> and add the packed string to out
        else:
            s = tokens[pos]
            pos += 1
            # TODO: unpack s and add "<count> <word> <word> ..." to out
    sys.stdout.write("\n".join(out) + "\n")


main()
