import sys


def longer_word(a, b):
    # The longer word wins. On equal length, the one that comes first in dictionary order wins.
    if len(a) != len(b):
        if len(a) > len(b):
            return a
        return b
    if a < b:
        return a
    return b


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        answer = longer_word(a, b)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
